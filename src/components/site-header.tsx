import Link from 'next/link';
import { locales, pathOf, type Locale, type Route } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { ThemeToggle } from './theme-toggle';

interface SiteHeaderProps {
  locale: Locale;
  /** The current page, so the language switch links to the same page in the other language. */
  route: Route;
}

export function SiteHeader({ locale, route }: SiteHeaderProps) {
  const t = ui[locale];
  const home = pathOf(locale, { page: 'home' });
  // On the home page the section links stay in-page; elsewhere they lead back to the section.
  const section = (id: string) => (route.page === 'home' ? `#${id}` : `${home}#${id}`);

  return (
    <header className="page-grid items-baseline gap-y-3 py-5.5">
      <Link
        href={home}
        className="col-span-6 font-semibold tracking-[-0.01em] link-plain md:col-span-3"
      >
        Tarek Hammami
      </Link>
      <nav
        aria-label={t.nav.label}
        className="col-span-full row-start-2 flex gap-5.5 md:col-[4/9] md:row-start-1"
      >
        <a className="link-plain" href={section('work')}>
          {t.nav.work}
        </a>
        <a className="link-plain" href={section('experience')}>
          {t.nav.experience}
        </a>
        <a className="link-plain" href={section('contact')}>
          {t.nav.contact}
        </a>
      </nav>
      <div className="col-span-6 flex items-baseline gap-5 justify-self-end text-small max-[22.5rem]:col-span-full max-[22.5rem]:justify-self-start md:col-[9/13]">
        <ul aria-label={t.prefs.language} className="flex gap-2.5">
          {locales.map((code) => {
            const current = code === locale;
            return (
              <li key={code}>
                <a
                  href={pathOf(code, route)}
                  hrefLang={code}
                  lang={code}
                  aria-current={current ? 'true' : undefined}
                  className={
                    current
                      ? 'font-semibold text-ink decoration-signal decoration-2 underline-offset-[0.3em] hover:decoration-signal'
                      : 'text-ink-2 link-plain'
                  }
                >
                  {code.toUpperCase()}
                  <span className="sr-only">, {ui[code].languageName}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <ThemeToggle label={t.prefs.darkTheme} />
      </div>
    </header>
  );
}
