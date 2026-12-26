import { CaseCard } from '@/components/case-study/case-card';
import { ExternalLink } from '@/components/external-link';
import { SectionHeading } from '@/components/section-heading';
import { Trace } from '@/components/trace';
import { home } from '@/content/home';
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
      {studies.map((study) => (
        <CaseCard key={study.frontmatter.slug} study={study} locale={locale} />
      ))}
      <SideProjectCard locale={locale} />
    </section>
  );
}

function SideProjectCard({ locale }: { locale: Locale }) {
  const t = ui[locale].caseStudy;
  const project = home[locale].sideProject;
  return (
    <article className="col-span-full grid grid-cols-subgrid gap-y-5 border-b border-rule pt-7 pb-11">
      <div className="col-span-full grid content-start gap-1 text-small text-ink-2 lg:col-[1/4]">
        <p>{t.sideProject}</p>
        <p>{project.kind}</p>
      </div>
      <div className="col-span-full lg:col-[4/9]">
        <h3 className="text-title font-semibold font-narrow">{project.name}</h3>
        <p className="mt-3.5 max-w-[50ch]">{project.what}</p>
        <ul className="mt-4.5 flex flex-wrap gap-x-4 gap-y-2">
          {project.links.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href} locale={locale}>
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="col-span-full grid content-start gap-3.5 lg:col-[9/13]">
        <Trace
          from={0.8}
          to={1}
          height={64}
          className="h-16 w-full text-rule [--trace-width:1.25px]"
        />
        <p className="text-small text-ink-2">
          <span className="sr-only">{t.stack}: </span>
          {project.stack.join(', ')}
        </p>
      </div>
    </article>
  );
}
