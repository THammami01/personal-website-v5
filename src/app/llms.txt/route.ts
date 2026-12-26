import { home } from '@/content/home';
import { isPlaceholder, type Fact } from '@/content/placeholder';
import { pathOf } from '@/i18n/locales';
import { getCaseStudies, type CaseStudy } from '@/lib/case-studies';
import { isProduction } from '@/lib/env';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

const text = (value: Fact) => {
  if (!isPlaceholder(value)) return value;
  if (isProduction) throw new Error(`A placeholder would reach llms.txt: "${value.placeholder}"`);
  return `[Placeholder: ${value.placeholder}]`;
};

/** A plain summary for AI assistants (llmstxt.org), built from the same content as the pages. */
export async function GET() {
  const c = home.en;
  const studies = await getCaseStudies('en');
  const url = (path: string) => new URL(path, site.url).href;
  const caseStudyLine = ({ frontmatter: { title, slug, summary } }: CaseStudy) =>
    `- [${title}](${url(pathOf('en', { page: 'work', slug }))}): ${text(summary)}`;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${c.hero.role} ${c.hero.lead}`,
    '',
    `${c.hero.openTo}. ${c.hero.available}.`,
    '',
    '## Pages',
    '',
    `- [Home (English)](${url(pathOf('en', { page: 'home' }))})`,
    `- [Startseite (Deutsch)](${url(pathOf('de', { page: 'home' }))})`,
    `- [CV](${url(pathOf('en', { page: 'cv' }))})`,
    '',
    ...(studies.length > 0 ? ['## Case studies', '', ...studies.map(caseStudyLine), ''] : []),
    '## Contact',
    '',
    `- Email: ${site.email}`,
    `- GitHub: ${site.github.url}`,
    `- LinkedIn: ${site.linkedin.url}`,
    `- Schedule a call: ${site.calendar}`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
