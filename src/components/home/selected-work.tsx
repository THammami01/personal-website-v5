import { CaseCard } from '@/components/case-study/case-card';
import { ExternalLink } from '@/components/external-link';
import { InProgress } from '@/components/in-progress';
import { Fact } from '@/components/placeholder';
import { SectionHeading } from '@/components/section-heading';
import { Trace } from '@/components/trace';
import { home } from '@/content/home';
import { hiddenWork } from '@/content/in-progress';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import type { CaseStudy } from '@/lib/case-studies';

export function SelectedWork({
  locale,
  studies,
}: {
  locale: Locale;
  studies: readonly CaseStudy[];
}) {
  const t = ui[locale];
  return (
    <section id="work" className="page-grid mt-section" aria-labelledby="work-h">
      <SectionHeading id="work-h">{t.sections.work}</SectionHeading>
      {studies.length === 0 ? (
        <InProgress locale={locale} className="col-span-full pt-7 lg:col-[4/10]" />
      ) : (
        <>
          {studies.map((study) => (
            <CaseCard key={study.frontmatter.slug} study={study} locale={locale} />
          ))}
          {!hiddenWork.has('side-projects') && <SideProjects locale={locale} />}
        </>
      )}
    </section>
  );
}

/** The last row of Selected work. */
function SideProjects({ locale }: { locale: Locale }) {
  const t = ui[locale].caseStudy;
  const { title, kind, what, sold } = home[locale].sideProjects;
  return (
    <article className="col-span-full grid grid-cols-subgrid gap-y-5 border-b border-rule pt-7 pb-11">
      <div className="col-span-full grid content-start gap-1 text-small text-ink-2 lg:col-[1/4]">
        <p>{t.sideProjects}</p>
        <p>{kind}</p>
      </div>
      <div className="col-span-full lg:col-[4/9]">
        <h3 className="text-title font-semibold font-narrow">{title}</h3>
        <p className="mt-3.5 max-w-[50ch]">
          {what} <Fact value={sold} />
        </p>
        <p className="mt-4.5">
          <ExternalLink href="https://builtby.tarekhammami.com/" locale={locale}>
            builtby.tarekhammami.com
          </ExternalLink>
        </p>
      </div>
      <div className="col-span-full lg:col-[9/13]">
        <Trace
          from={0.8}
          to={1}
          height={64}
          className="h-16 w-full text-rule [--trace-width:1.25px]"
        />
      </div>
    </article>
  );
}
