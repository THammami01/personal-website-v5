import Link from 'next/link';
import { otherLocale, pathOf, type Locale, type Route } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { site } from '@/lib/site';
import { Trace } from './trace';

export function SiteFooter({ locale, route }: { locale: Locale; route: Route }) {
  const t = ui[locale];
  const other = otherLocale(locale);
  return (
    <footer className="page-grid mt-section gap-y-4 pb-18 text-small text-ink-2">
      <Trace
        from={0.06}
        to={0.48}
        height={36}
        className="col-span-full h-9 w-full text-rule [--trace-width:1px]"
      />
      <p className="col-span-full md:col-span-4">
        {site.name}, {site.city}
      </p>
      <ul className="col-span-full flex flex-wrap gap-x-4.5 gap-y-2 md:col-[5/13] md:justify-self-end">
        <li>
          <Link href={pathOf(locale, { page: 'privacy' })}>{t.footer.privacy}</Link>
        </li>
        <li>
          <a href={pathOf(other, route)} hrefLang={other} lang={other}>
            {t.footer.switchTo}
          </a>
        </li>
        <li>{t.footer.noTracking}</li>
      </ul>
    </footer>
  );
}
