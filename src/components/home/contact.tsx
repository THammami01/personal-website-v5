import { CopyEmail } from '@/components/copy-email';
import { CvLink } from '@/components/cv-link';
import { ExternalLink } from '@/components/external-link';
import { SectionHeading } from '@/components/section-heading';
import { home } from '@/content/home';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { site } from '@/lib/site';

export function Contact({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const facts = home[locale].facts;
  const [mailbox, domain] = site.email.split(/(?<=@)/);
  const rows = [
    { label: t.facts.based, value: site.city },
    { label: t.facts.openTo, value: facts.openTo },
    { label: t.facts.available, value: facts.available },
    { label: t.facts.permit, value: facts.permit },
    { label: t.facts.languages, value: facts.languages },
    { label: t.facts.references, value: facts.references },
    {
      label: 'GitHub',
      value: (
        <ExternalLink href={site.github.url} locale={locale}>
          {site.github.handle}
        </ExternalLink>
      ),
    },
    {
      label: 'LinkedIn',
      value: (
        <ExternalLink href={site.linkedin.url} locale={locale}>
          {site.linkedin.handle}
        </ExternalLink>
      ),
    },
  ];

  return (
    <section id="contact" className="page-grid mt-section" aria-labelledby="contact-h">
      <SectionHeading id="contact-h">{t.sections.contact}</SectionHeading>
      <a
        href={`mailto:${site.email}`}
        className="col-span-full mt-7 justify-self-start text-display-contact font-semibold [overflow-wrap:anywhere] font-condensed no-underline hover:underline hover:decoration-signal hover:decoration-3 hover:underline-offset-[0.12em]"
      >
        {/* Where it needs two lines, it breaks after the @. */}
        {mailbox}
        <wbr />
        {domain}
      </a>
      <div className="col-span-full mt-7 grid content-start gap-3 lg:col-[9/13] lg:row-start-3 lg:mt-10 lg:border-t lg:border-ink lg:pt-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a className="btn btn-solid" href={`mailto:${site.email}`}>
            {t.hero.email}
          </a>
          <CopyEmail
            email={site.email}
            label={t.copy.label}
            done={t.copy.done}
            announce={t.copy.announce}
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <ExternalLink className="btn" href={site.calendar} locale={locale}>
            {t.contact.call}
          </ExternalLink>
          <p className="text-small text-ink-2">{t.contact.callVia}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <CvLink cv="en" className="btn">
            {t.contact.cvEn}
          </CvLink>
          <CvLink cv="de" className="btn">
            {t.contact.cvDe}
          </CvLink>
        </div>
      </div>
      <dl className="col-span-full mt-10 grid grid-cols-subgrid border-t border-ink lg:col-[1/9] lg:row-start-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="col-span-full grid grid-cols-subgrid gap-y-0.5 border-b border-rule pt-2.5 pb-3 md:items-baseline"
          >
            <dt className="col-span-full text-small text-ink-2 md:col-[1/4]">{row.label}</dt>
            <dd className="col-span-full md:col-[4/-1]">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
