import { notFound } from 'next/navigation';
import { CaseStudyPage } from '@/components/case-study/case-study-page';
import { PageShell } from '@/components/page-shell';
import type { Locale } from '@/i18n/locales';
import { getCaseStudy } from '@/lib/case-studies';

export async function CaseStudyView({ locale, slug }: { locale: Locale; slug: string }) {
  const study = await getCaseStudy(locale, slug);
  if (!study) notFound();
  return (
    <PageShell locale={locale} route={{ page: 'work', slug }}>
      <CaseStudyPage study={study} locale={locale} />
    </PageShell>
  );
}
