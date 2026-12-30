import { SectionHeading } from '@/components/section-heading';
import { home, type WayOfWorking } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { corner, stepHeights } from '@/lib/corner';

/** Left edge of a step: four columns with a gutter between them. */
const stepLeft = (step: number) => `calc(${step} * (100% + var(--spacing-gutter)) / 4)`;

/** The rule as a picture: one corner, braked early (signal) and braked late (grey). */
function CornerTrace({ graph, steps }: Pick<WayOfWorking, 'graph' | 'steps'>) {
  return (
    <div className="relative col-span-full mt-11 h-[clamp(8.5rem,22vh,12.5rem)]" aria-hidden="true">
      {steps.map(({ name }, step) => (
        <span
          key={name}
          className="absolute top-0 -bottom-4 w-px bg-rule"
          style={{ left: stepLeft(step) }}
        />
      ))}
      <p className="absolute top-0 left-3 -translate-y-1/2 text-small text-ink-2">{graph.speed}</p>
      <div className="corner-draw absolute inset-0">
        <svg
          className="trace absolute inset-0 size-full"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path
            d={corner.late}
            vectorEffect="non-scaling-stroke"
            className="text-ink-2 [--trace-width:1px]"
          />
          <path
            d={corner.withAi}
            vectorEffect="non-scaling-stroke"
            strokeDasharray="1 5"
            className="text-signal [--trace-width:2px]"
          />
          <path
            d={corner.early}
            vectorEffect="non-scaling-stroke"
            className="text-signal [--trace-width:2px]"
          />
        </svg>
        {stepHeights.map((top, step) => (
          <span
            key={step}
            className="absolute -mt-[5px] -ml-[5px] size-2.5 border-2 border-paper bg-signal"
            style={{ left: stepLeft(step), top: `${top}%` }}
          />
        ))}
      </div>
      <p
        className="absolute top-[2%] pl-2 text-small text-signal-text md:pl-3"
        style={{ left: stepLeft(1) }}
      >
        {graph.ai}
      </p>
      {/* One word per line on phones, where a column is narrow. */}
      <p
        className="absolute top-[76%] w-min pl-2 text-small text-ink-2 md:top-[83%] md:w-auto md:pl-3"
        style={{ left: stepLeft(2) }}
      >
        {graph.late}
      </p>
      {/* From 64rem up the steps themselves stand below the lines. Below 22.5rem there is no room. */}
      {steps.map(({ name }, step) => (
        <p
          key={name}
          className="absolute -bottom-10 text-small max-[22.5rem]:hidden lg:hidden"
          style={{ left: stepLeft(step) }}
        >
          {name}
        </p>
      ))}
    </div>
  );
}

/** A rule from racing, the four steps along one corner, and how AI agents fit in. */
export function HowIWork({ locale }: { locale: Locale }) {
  const { rule, why, graph, steps, ai } = home[locale].howIWork;
  return (
    <section className="page-grid mt-section" aria-labelledby="how-h">
      <SectionHeading id="how-h">{ui[locale].sections.howIWork}</SectionHeading>
      <div className="col-span-full pt-7 lg:col-[4/10]">
        <p className="text-title font-semibold text-balance font-narrow">{rule}</p>
        <p className="mt-3.5 text-lead">{why}</p>
      </div>
      <CornerTrace graph={graph} steps={steps} />
      <ol className="col-span-full mt-14 grid gap-x-gutter border-t border-rule max-[22.5rem]:mt-7 lg:mt-7 lg:grid-cols-4 lg:border-t-0">
        {steps.map(({ name, text }) => (
          <li
            key={name}
            className="grid content-start gap-x-gutter gap-y-1.5 border-b border-rule py-4 md:grid-cols-4 lg:grid-cols-1 lg:border-b-0 lg:py-0"
          >
            <h3 className="text-lead font-semibold">{name}</h3>
            <p className="max-w-[52ch] md:col-span-3 lg:col-span-1 lg:pr-4">{text}</p>
          </li>
        ))}
      </ol>
      <div className="col-span-full mt-10 lg:mt-11">
        <h3 className="border-b border-ink pb-2.5 font-semibold">{ai.title}</h3>
        <ul className="grid gap-x-gutter lg:grid-cols-4">
          {ai.parts.map(({ name, text }) => (
            <li
              key={name}
              className="grid content-start gap-x-gutter gap-y-1 border-b border-rule py-4 md:grid-cols-4 lg:grid-cols-1"
            >
              <h4 className="font-semibold">{name}</h4>
              <p className="max-w-[52ch] text-ink-2 md:col-span-3 lg:col-span-1 lg:pr-4">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
