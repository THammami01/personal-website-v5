import type { Metadata } from 'next';
import Link from 'next/link';
import { RootDocument } from '@/components/root-document';
import { Trace } from '@/components/trace';
import { meta } from '@/i18n/meta';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${meta.en.notFound.title} / ${meta.de.notFound.title}`,
  robots: { index: false },
};

// TODO(tarek): proofread the German half.

/** One 404 page for both languages: a static host serves the same file for every missing URL. */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <main id="main" tabIndex={-1} className="page-grid pt-hero outline-none">
        <p className="col-span-full text-small text-ink-2">404</p>
        <div className="col-span-full mt-5 grid grid-cols-subgrid gap-y-12">
          <section className="col-span-full lg:col-span-6" aria-labelledby="nf-en">
            <h1 id="nf-en" className="text-display-2 font-semibold font-condensed">
              {meta.en.notFound.title}
            </h1>
            <p className="mt-7 max-w-[40ch] text-lead">
              This address does not exist, or it moved when the site was rebuilt. The home page
              links to everything: work, experience, CV and contact.
            </p>
            <p className="mt-6">
              <Link className="btn btn-solid" href="/">
                Go to the home page
              </Link>
            </p>
          </section>
          <section lang="de" className="col-span-full lg:col-span-6" aria-labelledby="nf-de">
            <h2 id="nf-de" className="text-display-2 font-semibold font-condensed">
              {meta.de.notFound.title}
            </h2>
            <p className="mt-7 max-w-[40ch] text-lead">
              Diese Adresse gibt es nicht, oder sie hat sich beim Neuaufbau der Website geändert.
              Die Startseite verlinkt alles: Projekte, Werdegang, Lebenslauf und Kontakt.
            </p>
            <p className="mt-6">
              <Link className="btn btn-solid" href="/de/">
                Zur Startseite
              </Link>
            </p>
          </section>
        </div>
        <Trace
          from={0.06}
          to={0.48}
          height={36}
          className="col-span-full mt-section h-9 w-full text-rule [--trace-width:1px]"
        />
      </main>
    </RootDocument>
  );
}
