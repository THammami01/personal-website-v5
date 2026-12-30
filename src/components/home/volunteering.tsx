import { SectionHeading } from '@/components/section-heading';
import { home } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { TimelineEntry } from './timeline-entry';

/** Unpaid work, in the same rows as Experience. */
export function Volunteering({ locale }: { locale: Locale }) {
  return (
    <section className="page-grid mt-section" aria-labelledby="volunteering-h">
      <SectionHeading id="volunteering-h">{ui[locale].sections.volunteering}</SectionHeading>
      <ol className="col-span-full grid grid-cols-subgrid">
        {home[locale].volunteering.map(({ what, ...entry }) => (
          <TimelineEntry key={entry.org} {...entry}>
            <p className="col-span-full max-w-[76ch] lg:col-[4/13]">{what}</p>
          </TimelineEntry>
        ))}
      </ol>
    </section>
  );
}
