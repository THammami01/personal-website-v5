import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { locales } from '@/i18n/locales';
import { isVisible, parseCaseStudy, readingMinutes, type Frontmatter } from '@/lib/case-studies';

const base: Frontmatter = {
  title: 'A title',
  slug: 'a-title',
  status: 'published',
  order: 1,
  summary: 'Two sentences.',
  client: 'Client',
  setup: 'Setup',
  role: 'Role',
  period: '01/2024 to 06/2025',
  sector: 'Sector',
  stack: ['TypeScript'],
  outcomes: ['An outcome'],
  confidentialityReviewed: true,
};

const source = (fm: Record<string, unknown>, body = 'Body text.') =>
  `---\n${Object.entries(fm)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join('\n')}\n---\n${body}`;

describe('publishing rule', () => {
  it('shows everything in preview builds', () => {
    expect(
      isVisible({ ...base, status: 'placeholder', confidentialityReviewed: false }, false),
    ).toBe(true);
  });

  it('shows only published and confidentiality-reviewed case studies in production', () => {
    expect(isVisible(base, true)).toBe(true);
    expect(isVisible({ ...base, confidentialityReviewed: false }, true)).toBe(false);
    expect(isVisible({ ...base, status: 'draft' }, true)).toBe(false);
    expect(isVisible({ ...base, status: 'placeholder' }, true)).toBe(false);
  });
});

describe('parseCaseStudy', () => {
  it('accepts valid frontmatter', () => {
    expect(parseCaseStudy(source(base), 'x.mdx', 'en').frontmatter.slug).toBe('a-title');
  });

  it('rejects unknown and missing fields', () => {
    expect(() => parseCaseStudy(source({ ...base, extra: 1 }), 'x.mdx', 'en')).toThrow(
      /invalid frontmatter/,
    );
    const withoutRole: Partial<Frontmatter> = { ...base };
    delete withoutRole.role;
    expect(() => parseCaseStudy(source(withoutRole), 'x.mdx', 'en')).toThrow(/invalid frontmatter/);
  });

  it('refuses a published case study that still holds a placeholder', () => {
    const fm = { ...base, period: { placeholder: 'MM/YYYY to MM/YYYY' } };
    expect(() => parseCaseStudy(source(fm), 'x.mdx', 'en')).toThrow(
      /placeholder in the frontmatter/,
    );
    expect(() => parseCaseStudy(source(base, '<Placeholder label="x" />'), 'x.mdx', 'en')).toThrow(
      /body/,
    );
    expect(() => parseCaseStudy(source(base, 'TODO(tarek): numbers'), 'x.mdx', 'en')).toThrow(
      /body/,
    );
  });

  it('allows placeholders while the status is placeholder', () => {
    const fm = { ...base, status: 'placeholder', period: { placeholder: 'MM/YYYY to MM/YYYY' } };
    expect(parseCaseStudy(source(fm, '<Placeholder />'), 'x.mdx', 'en').frontmatter.status).toBe(
      'placeholder',
    );
  });
});

describe('readingMinutes', () => {
  it('counts placeholder blocks with the length they stand for', () => {
    expect(readingMinutes('<PlaceholderText label="x" words={1000} />')).toBe(5);
    expect(readingMinutes('short')).toBe(1);
  });
});

describe('content/work', () => {
  const dir = path.join(process.cwd(), 'content', 'work');
  const slugs = readdirSync(dir);

  it.each(slugs)('%s parses in both languages and keeps facts in step', (slug) => {
    const [en, de] = locales.map((locale) => {
      const file = path.join(dir, slug, `${locale}.mdx`);
      return parseCaseStudy(readFileSync(file, 'utf8'), file, locale).frontmatter;
    });
    expect(en?.slug).toBe(slug);
    expect(de?.slug).toBe(slug);
    for (const key of ['status', 'order', 'confidentialityReviewed'] as const) {
      expect(de?.[key], key).toEqual(en?.[key]);
    }
    // Placeholder labels are translated; real stack entries must match.
    const real = (stack: Frontmatter['stack'] = []) =>
      stack.map((item) => (typeof item === 'string' ? item : null));
    expect(real(de?.stack)).toEqual(real(en?.stack));
  });
});
