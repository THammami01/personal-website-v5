import type { ReactNode } from 'react';
import type { Locale, Route } from '@/i18n/locales';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/** Header, main landmark and footer around a page's content. */
export function PageShell({
  locale,
  route,
  children,
}: {
  locale: Locale;
  route: Route;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader locale={locale} route={route} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter locale={locale} route={route} />
    </>
  );
}
