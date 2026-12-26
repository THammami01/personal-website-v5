import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { ThemeScript } from './theme-script';
import '@/app/globals.css';

const instrumentSans = localFont({
  src: '../fonts/instrument-sans.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-instrument',
  declarations: [{ prop: 'font-stretch', value: '75% 100%' }],
});

/** The <html> document shared by the EN and DE root layouts. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    // The theme script sets data-theme and data-js before hydration.
    <html lang={locale} className={instrumentSans.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[1000] -translate-y-[300%] bg-paper px-3.5 py-2.5 outline-2 outline-ink focus-visible:translate-y-0"
        >
          {ui[locale].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
