import { useId } from 'react';
import { CopyEmail } from '@/components/copy-email';
import { CvLink } from '@/components/cv-link';
import { Trace } from '@/components/trace';
import { home } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import portrait from '@/images/portrait.webp';
import { site } from '@/lib/site';
import { tracePath } from '@/lib/trace';

/** Where the lap starts: hard braking to the left of the head, a straight to the right of it. */
const start = 0.875;
/** The part of the lap that can show behind the portrait. On phones it is a good third. */
const behind = 0.4;
const earlierLaps = Array.from({ length: 13 }, (_, i) => i);

/** The trace repeated behind the portrait, stacked upwards and fading out, like laps in a comparison. */
function EarlierLaps() {
  const id = useId();
  return (
    <svg
      className="absolute bottom-[3%] left-0 h-[20%] overflow-visible fill-none stroke-on-signal md:h-[30%]"
      style={{ width: `${behind * 100}cqi` }}
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path
          id={id}
          d={tracePath({ from: start, to: start + behind, step: 2 })}
          vectorEffect="non-scaling-stroke"
        />
      </defs>
      {earlierLaps.map((i) => (
        <use key={i} href={`#${id}`} y={(i + 1) * -22} opacity={0.44 - i * 0.026} />
      ))}
    </svg>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const c = home[locale].hero;
  const t = ui[locale];
  return (
    <section className="@container page-grid pt-9 md:pt-hero" aria-labelledby="hero-name">
      {/* Portrait, name and trace share one rule. The name stands on the trace, which passes
          behind the head. */}
      <div className="relative col-span-full grid h-masthead grid-cols-subgrid border-b border-ink md:h-masthead-line">
        <div className="absolute inset-y-0 left-0 aspect-square overflow-hidden bg-backdrop">
          <EarlierLaps />
        </div>
        <Trace
          from={start}
          to={start + 1}
          draw
          className="absolute bottom-[3%] left-0 h-[20%] w-full text-signal [--trace-duration:2.2s] [--trace-width:2px] md:h-[30%]"
        />
        <img
          src={portrait.src}
          width={portrait.width}
          height={portrait.height}
          alt={t.hero.portrait}
          decoding="async"
          className="absolute inset-y-0 left-0 h-full w-auto"
        />
        <h1
          id="hero-name"
          className="relative col-span-full mb-[calc(var(--spacing-masthead)*0.27)] ml-[calc(var(--spacing-masthead)*1.11)] self-end text-display-1 font-semibold whitespace-nowrap font-condensed md:col-[4/13] md:mb-[calc(var(--spacing-masthead-line)*0.38)] md:-ml-[0.02em] md:text-display-1-line"
        >
          <span className="block md:inline">{c.first}</span>{' '}
          <span className="block md:inline">{c.last}</span>
        </h1>
      </div>
      <p className="col-span-full mt-6 max-w-[36ch] text-lead md:max-w-[46ch] lg:col-[4/9] lg:row-start-2 lg:mt-8 lg:max-w-none lg:self-baseline">
        {c.role} {c.lead}
      </p>
      <ul className="col-span-full mt-6 text-ink-2 lg:col-[1/4] lg:row-start-2 lg:mt-8 lg:self-baseline">
        <li>{c.openTo}</li>
        <li>{c.available}</li>
      </ul>
      <div className="col-span-full mt-5 flex flex-wrap items-center gap-x-3 gap-y-2.5 lg:col-[9/13] lg:row-start-2 lg:mt-8 lg:self-baseline">
        <CvLink cv={locale} className="btn btn-solid">
          {t.hero.cv}
        </CvLink>
        <a className="btn" href={`mailto:${site.email}`}>
          {t.hero.email}
        </a>
        <div className="flex flex-wrap items-baseline gap-x-2.5">
          <span className="text-small text-ink-2">{site.email}</span>
          <CopyEmail
            email={site.email}
            label={t.copy.label}
            done={t.copy.done}
            announce={t.copy.announce}
          />
        </div>
      </div>
    </section>
  );
}
