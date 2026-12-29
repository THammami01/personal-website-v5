import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';
import { hiddenWork } from '@/content/in-progress';
import type { Locale } from '@/i18n/locales';
import { isProduction } from './env';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'work');

const placeholder = z.object({ placeholder: z.string().min(1) }).strict();
const fact = z.union([z.string().min(1), placeholder]);

export const frontmatterSchema = z
  .object({
    title: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    status: z.enum(['placeholder', 'draft', 'published']),
    order: z.number().int().positive(),
    summary: fact,
    client: fact,
    setup: fact,
    role: fact,
    period: fact,
    sector: fact,
    stack: z.array(fact),
    outcomes: z.array(fact),
    confidentialityReviewed: z.boolean(),
  })
  .strict();

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export interface CaseStudy {
  locale: Locale;
  frontmatter: Frontmatter;
  /** MDX source without the frontmatter. */
  body: string;
  readingMinutes: number;
}

const PLACEHOLDER_IN_BODY = /<Placeholder|TODO\(|\bplaceholder\b/i;

/** True when the frontmatter still holds a placeholder value. */
export function hasPlaceholderFact(fm: Frontmatter): boolean {
  const values = [
    fm.summary,
    fm.client,
    fm.setup,
    fm.role,
    fm.period,
    fm.sector,
    ...fm.stack,
    ...fm.outcomes,
  ];
  return values.some((value) => typeof value !== 'string');
}

/**
 * The publishing rule from CLAUDE.md: a case study is public only when it is
 * published and Tarek has set confidentialityReviewed. Preview builds show all of them.
 */
export function isVisible(fm: Frontmatter, production = isProduction): boolean {
  if (!production) return true;
  return fm.status === 'published' && fm.confidentialityReviewed;
}

export function parseCaseStudy(source: string, file: string, locale: Locale): CaseStudy {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${file}: missing frontmatter`);
  const [, yaml = '', body = ''] = match;
  const result = frontmatterSchema.safeParse(parseYaml(yaml));
  if (!result.success)
    throw new Error(`${file}: invalid frontmatter\n${z.prettifyError(result.error)}`);
  const frontmatter = result.data;
  if (frontmatter.status === 'published') {
    if (hasPlaceholderFact(frontmatter))
      throw new Error(`${file}: published with a placeholder in the frontmatter`);
    if (PLACEHOLDER_IN_BODY.test(body))
      throw new Error(`${file}: published with a placeholder or TODO in the body`);
  }
  return { locale, frontmatter, body, readingMinutes: readingMinutes(body) };
}

/** About 200 words a minute. Placeholder blocks count with the length they stand for. */
export function readingMinutes(body: string): number {
  const text = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  const standIns = [...body.matchAll(/words=\{(\d+)\}/g)].reduce((sum, m) => sum + Number(m[1]), 0);
  return Math.max(1, Math.round((words + standIns) / 200));
}

async function loadAll(locale: Locale): Promise<CaseStudy[]> {
  const slugs = await readdir(CONTENT_DIR);
  const studies = await Promise.all(
    slugs.map(async (slug) => {
      const file = path.join(CONTENT_DIR, slug, `${locale}.mdx`);
      const study = parseCaseStudy(await readFile(file, 'utf8'), file, locale);
      if (study.frontmatter.slug !== slug)
        throw new Error(`${file}: slug does not match its folder`);
      return study;
    }),
  );
  return studies.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

/** Case studies that may appear on pages of this build, in display order. */
export async function getCaseStudies(locale: Locale): Promise<CaseStudy[]> {
  return (await loadAll(locale)).filter(
    ({ frontmatter }) => !hiddenWork.has(frontmatter.slug) && isVisible(frontmatter),
  );
}

export async function getCaseStudy(locale: Locale, slug: string): Promise<CaseStudy | undefined> {
  return (await getCaseStudies(locale)).find((study) => study.frontmatter.slug === slug);
}

/**
 * Static params for the case study routes. A static export cannot have a dynamic
 * route without pages, so a production build with these routes needs at least one
 * published case study. While `work` is in progress, next.config.ts leaves them out.
 */
export async function caseStudyParams(locale: Locale): Promise<{ slug: string }[]> {
  const params = (await getCaseStudies(locale)).map((study) => ({ slug: study.frontmatter.slug }));
  if (params.length === 0) {
    throw new Error(
      'No case study is published and confidentiality-reviewed, so the production build has none to show. ' +
        'Publish at least one (status: "published", confidentialityReviewed: true) before a production build.',
    );
  }
  return params;
}
