import { SectionHeading } from '@/components/section-heading';
import { home, type Testimonial } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { Quote } from './quote';

/** One row on wide screens. On narrow ones these show, and the rest opens below them. */
const PER_ROW = 3;

export function Testimonials({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const { testimonials } = home[locale];
  const rest = testimonials.slice(PER_ROW);
  return (
    <section className="page-grid mt-section" aria-labelledby="testimonials-h">
      <SectionHeading id="testimonials-h" note={t.testimonials.sources}>
        {t.sections.testimonials}
      </SectionHeading>
      <TestimonialGrid items={testimonials.slice(0, PER_ROW)} locale={locale} />
      {/* Always open on wide screens. Browsers without ::details-content keep the toggle there. */}
      <details className="group col-span-full lg:details-content:[content-visibility:visible]">
        <summary className="flex min-h-11 cursor-pointer items-center gap-2 border-b border-rule py-3 font-semibold lg:supports-[selector(::details-content)]:hidden [&::-webkit-details-marker]:hidden">
          <span aria-hidden="true">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">−</span>
          </span>
          {t.testimonials.more(rest.length)}
        </summary>
        <TestimonialGrid items={rest} locale={locale} />
      </details>
    </section>
  );
}

function TestimonialGrid({ items, locale }: { items: readonly Testimonial[]; locale: Locale }) {
  const t = ui[locale].testimonials;
  return (
    <ul className="col-span-full grid gap-x-gutter lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.name} className="border-b border-rule pt-5 pb-7">
          <figure>
            <figcaption className="flex items-center gap-3 text-small text-ink-2">
              <img
                src={item.photo.src}
                width={48}
                height={48}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-12 shrink-0 grayscale"
              />
              <div>
                <p className="text-body font-semibold text-ink">{item.name}</p>
                <p>{item.title}</p>
              </div>
            </figcaption>
            <Quote text={item.quote} name={item.name} more={t.readMore} less={t.readLess} />
          </figure>
        </li>
      ))}
    </ul>
  );
}
