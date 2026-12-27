import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { mdxComponents } from '@/components/mdx-components';
import { PageShell } from '@/components/page-shell';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';
import { renderMdx } from '@/lib/mdx';

/**
 * The privacy policy from `content/privacy`. It describes what this site really does, so it has to
 * change with the host, the email provider or the scheduling service.
 */
export async function LegalView({ locale }: { locale: Locale }) {
  const file = path.join(process.cwd(), 'content', 'privacy', `${locale}.mdx`);
  const policy = await renderMdx(await readFile(file, 'utf8'), mdxComponents(locale));
  return (
    <PageShell locale={locale} route={{ page: 'privacy' }}>
      <div className="page-grid pt-hero">
        <h1 className="col-span-full text-display-2 font-semibold font-condensed">
          {ui[locale].legal.privacy}
        </h1>
        <div className="col-span-full mt-10 max-w-prose lg:col-[4/10]">{policy}</div>
      </div>
    </PageShell>
  );
}
