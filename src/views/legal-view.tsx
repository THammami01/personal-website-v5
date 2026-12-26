import { PageShell } from '@/components/page-shell';
import { Placeholder } from '@/components/placeholder';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

/**
 * Shell for the privacy page. Tarek supplies the legal text
 * (generator or lawyer); nothing here is legal wording.
 */
export function LegalView({ locale }: { locale: Locale }) {
  const title = ui[locale].legal.privacy;
  const label =
    locale === 'de'
      ? 'Datenschutzerklärung, von Tarek geliefert'
      : 'privacy policy, supplied by Tarek';
  return (
    <PageShell locale={locale} route={{ page: 'privacy' }}>
      <div className="page-grid pt-hero">
        <h1 className="col-span-full text-display-2 font-semibold font-condensed">{title}</h1>
        <div className="col-span-full mt-10 max-w-prose lg:col-[4/10]">
          <p>
            <Placeholder label={label} />
          </p>
        </div>
      </div>
    </PageShell>
  );
}
