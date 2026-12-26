import { SectionHeading } from '@/components/section-heading';
import { home } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

export function HowIWork({ locale }: { locale: Locale }) {
  return (
    <section className="page-grid mt-section" aria-labelledby="how-h">
      <SectionHeading id="how-h">{ui[locale].sections.howIWork}</SectionHeading>
      <ul className="col-span-full lg:col-[4/10]">
        {home[locale].howIWork.map((line) => (
          <li key={line} className="border-b border-rule py-4.5 text-lead">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}
