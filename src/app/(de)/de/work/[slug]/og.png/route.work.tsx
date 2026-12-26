import { caseStudyParams, getCaseStudy } from '@/lib/case-studies';
import { ogImage } from '@/lib/og-image';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  return caseStudyParams('de');
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getCaseStudy('de', slug);
  return ogImage({ title: study?.frontmatter.title ?? 'Tarek Hammami', line: 'Tarek Hammami' });
}
