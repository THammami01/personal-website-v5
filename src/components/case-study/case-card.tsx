import Link from 'next/link';
import { ViewTransition } from 'react';
import { Fact, Placeholder } from '@/components/placeholder';
import { Trace } from '@/components/trace';
import { pathOf, type Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import type { CaseStudy } from '@/lib/case-studies';
import { FactList } from './fact-list';
import { traceRange, transitionNames } from './trace-range';

/** One row of Selected work. The whole row is the link ("Read case study" stretches over it). */
export function CaseCard({ study, locale }: { study: CaseStudy; locale: Locale }) {
  const fm = study.frontmatter;
  const t = ui[locale].caseStudy;
  const [from, to] = traceRange(fm.order);
  const names = transitionNames(fm.slug);
  return (
    <article className="group relative col-span-full grid grid-cols-subgrid gap-y-5 border-b border-rule pt-7 pb-11 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-[6px] has-[a:focus-visible]:outline-signal">
      <dl className="col-span-full grid content-start gap-1 text-small text-ink-2 lg:col-[1/4]">
        {fm.status === 'placeholder' && (
          <div>
            <dt className="sr-only">Status</dt>
            <dd>
              <Placeholder
                label={
                  locale === 'de'
                    ? 'Fallstudie noch nicht geschrieben'
                    : 'case study not written yet'
                }
              />
            </dd>
          </div>
        )}
        <div>
          <dt className="sr-only">{t.sector}</dt>
          <dd>
            <Fact value={fm.sector} />
          </dd>
        </div>
        <div>
          <dt className="sr-only">{t.role}</dt>
          <dd>
            <Fact value={fm.role} />
          </dd>
        </div>
        <div>
          <dt className="sr-only">{t.period}</dt>
          <dd>
            <Fact value={fm.period} />
          </dd>
        </div>
      </dl>
      <div className="col-span-full lg:col-[4/9]">
        <h3 className="text-title font-semibold font-narrow group-hover:underline group-hover:decoration-signal group-hover:decoration-2 group-hover:underline-offset-[0.1em]">
          <ViewTransition name={names.title} share="morph" default="none">
            <span className="block">{fm.title}</span>
          </ViewTransition>
        </h3>
        <p className="mt-3 text-small text-ink-2">
          <Fact value={fm.setup} />
        </p>
        <p className="mt-3.5 max-w-[50ch]">
          <Fact value={fm.summary} />
        </p>
        {fm.outcomes.length > 0 && (
          <ul
            aria-label={t.outcomes}
            className="mt-4.5 flex flex-wrap gap-x-4 gap-y-2 text-small text-ink-2"
          >
            {fm.outcomes.map((outcome, i) => (
              <li key={i}>
                <Fact value={outcome} />
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4.5">
          <Link
            href={pathOf(locale, { page: 'work', slug: fm.slug })}
            className="font-semibold decoration-ink group-hover:decoration-signal group-hover:decoration-2 after:absolute after:inset-0 focus-visible:outline-none"
          >
            {t.read}
            <span className="sr-only">: {fm.title}</span>
          </Link>
        </p>
      </div>
      <div className="col-span-full grid content-start gap-3.5 lg:col-[9/13]">
        <ViewTransition name={names.trace} share="morph" default="none">
          <div>
            <Trace
              from={from}
              to={to}
              height={64}
              className="h-16 w-full text-ink transition-colors duration-200 [--trace-width:1.25px] group-hover:text-signal group-has-[a:focus-visible]:text-signal"
            />
          </div>
        </ViewTransition>
        <p className="text-small text-ink-2">
          <span className="sr-only">{t.stack}: </span>
          <FactList values={fm.stack.slice(0, 5)} />
        </p>
      </div>
    </article>
  );
}
