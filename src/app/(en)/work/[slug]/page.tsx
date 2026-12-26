import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudyParams, getCaseStudy } from '@/lib/case-studies';
import { pageMetadata } from '@/lib/metadata';
import { CaseStudyView } from '@/views/case-study-view';
import { isPlaceholder } from '@/content/placeholder';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return caseStudyParams('en');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy('en', slug);
  if (!study) notFound();
  const { title, summary } = study.frontmatter;
  return pageMetadata({
    locale: 'en',
    route: { page: 'work', slug },
    title: `${title}, Tarek Hammami`,
    description: isPlaceholder(summary) ? title : summary,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <CaseStudyView locale="en" slug={slug} />;
}
