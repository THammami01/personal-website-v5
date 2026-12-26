import { SectionHeading } from '@/components/section-heading';
import { home, type Logo } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

export function WorkedWith({ locale }: { locale: Locale }) {
  return (
    <section className="page-grid mt-section" aria-labelledby="worked-with-h">
      <SectionHeading id="worked-with-h">{ui[locale].sections.workedWith}</SectionHeading>
      <ul className="col-span-full mt-4 grid gap-x-gutter gap-y-7 lg:grid-cols-[1fr_1fr_2fr] min-[80rem]:grid-cols-3">
        {home[locale].workedWith.map(({ logos, setup }) => (
          <li key={setup}>
            <div className="flex w-fit flex-wrap items-center gap-x-5 gap-y-3 clear-ground lg:min-h-16">
              {logos.map((logo) => (
                <LogoShape key={logo.name} logo={logo} />
              ))}
            </div>
            <p className="mt-2 text-small text-ink-2">{setup}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A mask filled with the text colour, so one file works in both themes, in print and in forced colours. */
function LogoShape({ logo: { name, image, width } }: { logo: Logo }) {
  return (
    <span
      role="img"
      aria-label={name}
      className="block bg-ink forced-color-adjust-none [print-color-adjust:exact] print:bg-[black] forced-colors:bg-[CanvasText]"
      style={{
        width,
        aspectRatio: `${image.width} / ${image.height}`,
        mask: `url("${image.src}") center / 100% 100% no-repeat`,
      }}
    />
  );
}
