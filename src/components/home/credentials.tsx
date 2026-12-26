import { ExternalLink } from '@/components/external-link';
import { SectionHeading } from '@/components/section-heading';
import { home } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

/** The degree as one row, then the certificates side by side: badge, name, date and verification page. */
export function Credentials({ locale }: { locale: Locale }) {
  const t = ui[locale].credentials;
  const { degree, certificates } = home[locale];
  return (
    <section className="page-grid mt-section" aria-labelledby="credentials-h">
      <SectionHeading id="credentials-h">{ui[locale].sections.credentials}</SectionHeading>
      <div className="col-span-full grid grid-cols-subgrid gap-y-1 border-b border-rule pt-4 pb-4.5 lg:items-baseline">
        <p className="col-span-full text-ink-2 lg:col-[1/4]">
          {t.completed} {degree.completed}
        </p>
        <div className="col-span-full lg:col-[4/9]">
          <h3 className="font-semibold">{degree.name}</h3>
          <p className="mt-0.5 text-ink-2">{degree.school}</p>
        </div>
        <p className="col-span-full lg:col-[9/13]">{degree.proof}</p>
      </div>
      <ul className="col-span-full mt-7 grid grid-cols-2 gap-x-gutter gap-y-9 md:grid-cols-3 lg:grid-cols-5">
        {certificates.map((item) => (
          <li key={item.name} className="relative">
            {/* clear-ground, because issuers do not allow patterns behind their badges. */}
            <img
              src={item.badge.src}
              width={item.badge.width}
              height={item.badge.height}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-16 w-auto clear-ground"
            />
            <h3 className="mt-3 font-semibold">{item.name}</h3>
            <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-small text-ink-2">
              {t.issued} {item.issued}
              {/* The link covers the whole item, so that a click on the badge works too. */}
              <span className="text-ink">
                <ExternalLink
                  href={item.verifyUrl}
                  locale={locale}
                  className="after:absolute after:inset-0"
                >
                  {t.verify}
                  <span className="sr-only">: {item.name}</span>
                </ExternalLink>
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
