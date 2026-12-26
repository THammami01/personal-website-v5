import { CvLink } from '@/components/cv-link';
import { PageShell } from '@/components/page-shell';
import { Placeholder } from '@/components/placeholder';
import { cvFiles } from '@/content/cv';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

export function CvView({ locale }: { locale: Locale }) {
  const t = ui[locale].cv;
  // The CV in the page's language comes first.
  const order: Locale[] = locale === 'de' ? ['de', 'en'] : ['en', 'de'];
  const anyPlaceholder = order.some((cv) => cvFiles[cv].status === 'placeholder');
  return (
    <PageShell locale={locale} route={{ page: 'cv' }}>
      <div className="page-grid pt-hero">
        <h1 className="col-span-full text-display-2 font-semibold font-condensed">{t.title}</h1>
        <p className="col-span-full mt-7 max-w-[46ch] text-lead lg:col-[1/8]">{t.intro}</p>
        {anyPlaceholder && (
          <p className="col-span-full mt-4 text-ink-2">
            <Placeholder
              label={
                locale === 'de'
                  ? 'beide PDFs, ersetzt in Schritt 4'
                  : 'both PDFs, replaced in Step 4'
              }
            />
          </p>
        )}
        <ul className="col-span-full mt-12 grid grid-cols-subgrid border-t border-ink">
          {order.map((cv) => (
            <li
              key={cv}
              className="col-span-full grid grid-cols-subgrid gap-y-2 border-b border-rule py-4.5 lg:items-baseline"
            >
              <p className="col-span-full text-small text-ink-2 lg:col-[1/4]">{t.pdf}</p>
              <p className="col-span-full text-lead font-semibold lg:col-[4/9]">
                {cv === 'en' ? t.en : t.de}
              </p>
              <p className="col-span-full lg:col-[9/13]">
                <CvLink cv={cv} className="btn">
                  {t.download}
                  <span className="sr-only">: {cv === 'en' ? t.en : t.de}</span>
                </CvLink>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
