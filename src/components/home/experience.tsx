import Link from 'next/link';
import { SectionHeading } from '@/components/section-heading';
import { home } from '@/content/home';
import { pathOf, type Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

/** A table on the page grid: dates on the label columns, employer on the content columns, role on the action columns. */
export function Experience({
  locale,
  linkedCaseStudies,
}: {
  locale: Locale;
  linkedCaseStudies: ReadonlySet<string>;
}) {
  const t = ui[locale];
  return (
    <section id="experience" className="page-grid mt-section" aria-labelledby="experience-h">
      <SectionHeading id="experience-h">{t.sections.experience}</SectionHeading>
      <ol className="col-span-full grid grid-cols-subgrid">
        {home[locale].experience.map((entry, i) => (
          <li
            key={i}
            className="col-span-full grid grid-cols-subgrid gap-y-2 border-b border-rule pt-4.5 pb-5.5 lg:items-baseline"
          >
            <p className="col-span-full lg:col-[1/4]">{entry.period}</p>
            <div className="col-span-full lg:col-[4/9]">
              <h3 className="text-lead font-semibold tracking-[-0.012em]">{entry.org}</h3>
              <p className="mt-1.5 max-w-[52ch] text-ink-2">{entry.what}</p>
            </div>
            <div className="col-span-full grid content-start justify-items-start gap-1 lg:col-[9/13]">
              <p>{entry.role}</p>
              {entry.caseStudy && linkedCaseStudies.has(entry.caseStudy) && (
                <Link
                  href={pathOf(locale, { page: 'work', slug: entry.caseStudy })}
                  className="mt-1 font-semibold decoration-ink"
                >
                  {t.experience.caseStudy}
                </Link>
              )}
            </div>
            {entry.clients && (
              <ul className="col-span-full mt-3 grid grid-cols-subgrid gap-y-4">
                {entry.clients.map((client) => (
                  <li
                    key={client.name}
                    className="col-span-full grid grid-cols-subgrid gap-y-1 lg:items-baseline"
                  >
                    <p className="col-span-full text-small text-ink-2 lg:col-[1/4]">
                      {client.period}
                    </p>
                    <div className="col-span-full lg:col-[4/9]">
                      <h4 className="font-semibold">{client.name}</h4>
                      <p className="mt-0.5 max-w-[52ch] text-ink-2">{client.what}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
