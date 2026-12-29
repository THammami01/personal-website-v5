import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { Fact } from '@/components/placeholder';
import { Trace } from '@/components/trace';
import { pathOf, type Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import type { CaseStudy } from '@/lib/case-studies';
import { renderMdx } from '@/lib/mdx';
import { FactList } from './fact-list';
import { ForecastDiagram } from './forecast-diagram';
import { mdxComponents } from '@/components/mdx-components';
import { Photo } from './photo';
import { transitionNames } from './trace-range';

const caseStudyComponents = (locale: Locale): MDXComponents => ({
  ...mdxComponents(locale),
  ForecastDiagram: () => <ForecastDiagram locale={locale} />,
  Photo,
});

export async function CaseStudyPage({ study, locale }: { study: CaseStudy; locale: Locale }) {
  const fm = study.frontmatter;
  const t = ui[locale].caseStudy;
  const names = transitionNames(fm.slug);
  const body = await renderMdx(study.body, caseStudyComponents(locale));
  const meta = [
    { key: 'setup', label: t.setup, value: <Fact value={fm.setup} />, span: 'lg:col-[1/4]' },
    { key: 'role', label: t.role, value: <Fact value={fm.role} />, span: 'lg:col-[4/6]' },
    { key: 'period', label: t.period, value: <Fact value={fm.period} />, span: 'lg:col-[6/9]' },
    { key: 'sector', label: t.sector, value: <Fact value={fm.sector} />, span: 'lg:col-[9/13]' },
    { key: 'stack', label: t.stack, value: <FactList values={fm.stack} />, span: 'lg:col-[1/9]' },
  ];

  return (
    <article>
      <div className="reading-progress" aria-hidden="true" />
      <header className="page-grid pt-[clamp(32px,7vh,80px)]">
        <div className="col-span-full flex justify-between gap-4 text-small text-ink-2">
          <nav aria-label="Breadcrumb">
            <Link href={`${pathOf(locale, { page: 'home' })}#work`}>{t.back}</Link>
          </nav>
          <span>{t.minutes(study.readingMinutes)}</span>
        </div>
        <h1 className="col-span-full mt-5 text-display-2 font-semibold font-condensed lg:col-[1/11]">
          <ViewTransition name={names.title} share="morph" default="none">
            <span className="block">{fm.title}</span>
          </ViewTransition>
        </h1>
        <p className="col-span-full mt-7 max-w-[46ch] text-lead lg:col-[1/8]">
          <Fact value={fm.summary} />
        </p>
        <dl className="col-span-full mt-12 grid grid-cols-subgrid gap-y-4.5 border-t border-ink pt-3.5 text-small">
          {meta.map((item) => (
            <div key={item.key} className={`col-span-full ${item.span}`}>
              <dt className="text-ink-2">{item.label}</dt>
              <dd className="mt-0.5">{item.value}</dd>
            </div>
          ))}
        </dl>
        <div className="col-span-full mt-11 border-b border-ink">
          <ViewTransition name={names.trace} share="morph" default="none">
            <div>
              <Trace
                draw
                height={140}
                className="h-[clamp(96px,17vh,168px)] w-full text-signal [--trace-width:2px]"
              />
            </div>
          </ViewTransition>
        </div>
      </header>
      <div className="page-grid pt-14">
        <div className="col-span-full max-w-prose lg:col-[4/10]">{body}</div>
      </div>
    </article>
  );
}
