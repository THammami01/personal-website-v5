import Link from 'next/link';
import { SectionHeading } from '@/components/section-heading';
import { home } from '@/content/home';
import { pathOf, type Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

/** The jobs of the CV as a table on the page grid: dates and place, then the work, then the role. */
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
            <div className="col-span-full lg:col-[1/4] lg:row-span-2">
              <p>{entry.period}</p>
              {entry.place && <p className="text-small text-ink-2">{entry.place}</p>}
            </div>
            <h3 className="col-span-full text-lead font-semibold tracking-[-0.012em] lg:col-[4/9]">
              {entry.org}
            </h3>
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
            {entry.what && (
              <div className="col-span-full max-w-[76ch] lg:col-[4/13]">
                <p>{entry.what}</p>
                {entry.bullets && (
                  <ul className="mt-2 grid gap-1.5 text-ink-2">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-5 before:absolute before:left-0 before:content-['+'/'']"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
                {entry.stack && <p className="mt-2.5 text-small text-ink-2">{entry.stack}</p>}
              </div>
            )}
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
                    <div className="col-span-full max-w-[76ch] lg:col-[4/13]">
                      <h4 className="font-semibold">{client.name}</h4>
                      <p className="mt-0.5 text-ink-2">{client.what}</p>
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
