import { Contact } from '@/components/home/contact';
import { Credentials } from '@/components/home/credentials';
import { Experience } from '@/components/home/experience';
import { Hero } from '@/components/home/hero';
import { HowIWork } from '@/components/home/how-i-work';
import { SelectedWork } from '@/components/home/selected-work';
import { Testimonials } from '@/components/home/testimonials';
import { Volunteering } from '@/components/home/volunteering';
import { WorkedWith } from '@/components/home/worked-with';
import { PageShell } from '@/components/page-shell';
import { JsonLd, personJsonLd } from '@/components/json-ld';
import { inProgress } from '@/content/in-progress';
import type { Locale } from '@/i18n/locales';
import { getCaseStudies } from '@/lib/case-studies';
import { isProduction } from '@/lib/env';

export async function HomeView({ locale }: { locale: Locale }) {
  const studies = isProduction && inProgress.has('work') ? [] : await getCaseStudies(locale);
  const linked = new Set(studies.map((study) => study.frontmatter.slug));
  return (
    <PageShell locale={locale} route={{ page: 'home' }}>
      <JsonLd data={personJsonLd(locale)} />
      <Hero locale={locale} />
      <WorkedWith locale={locale} />
      <SelectedWork locale={locale} studies={studies} />
      <HowIWork locale={locale} />
      <Experience locale={locale} linkedCaseStudies={linked} />
      <Volunteering locale={locale} />
      <Credentials locale={locale} />
      <Testimonials locale={locale} />
      <Contact locale={locale} />
    </PageShell>
  );
}
