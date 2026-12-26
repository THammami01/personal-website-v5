import type { MDXComponents } from 'mdx/types';
import type { ComponentProps, ReactNode } from 'react';
import { ExternalLink } from '@/components/external-link';
import { Placeholder } from '@/components/placeholder';
import type { Locale } from '@/i18n/locales';
import { isProduction } from '@/lib/env';

const FILLER =
  'This text stands in for the real section and keeps the page at its real length until the case study is written.';
const FILLER_DE =
  'Dieser Text steht für den echten Abschnitt und hält die Seite auf ihrer echten Länge, bis die Fallstudie geschrieben ist.';

/**
 * A section that is not written yet, at roughly its final length, so the layout is
 * tested with real proportions. Labelled, dashed, and a build error in production.
 */
function PlaceholderText({
  label,
  words,
  lang = 'en',
}: {
  label: string;
  words: number;
  lang?: 'en' | 'de';
}) {
  if (isProduction) throw new Error(`Placeholder text would reach a production page: "${label}"`);
  const sentence = lang === 'de' ? FILLER_DE : FILLER;
  const perSentence = sentence.split(' ').length;
  const sentences = Math.max(1, Math.round(words / perSentence));
  const paragraphs: string[] = [];
  for (let left = sentences; left > 0; left -= 4) {
    paragraphs.push(Array.from({ length: Math.min(4, left) }, () => sentence).join(' '));
  }
  return (
    <div data-placeholder className="mt-3.5 block placeholder-mark py-3 text-ink-2">
      <p className="font-semibold text-ink">
        {lang === 'de'
          ? `Placeholder: ${label}, etwa ${words} Wörter`
          : `Placeholder: ${label}, about ${words} words`}
      </p>
      {paragraphs.map((text, i) => (
        <p key={i} className="mt-2">
          {text}
        </p>
      ))}
    </div>
  );
}

/** Stands in for the architecture diagram (an accessible SVG with generic labels, later). */
function DiagramPlaceholder({ label }: { label: string }) {
  return (
    <figure className="mt-8 grid aspect-[16/7] place-items-center border border-dashed border-ink-2 p-6 text-center text-small text-ink-2">
      <figcaption>
        <Placeholder label={label} />
      </figcaption>
    </figure>
  );
}

function Tldr({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section aria-label={label} className="border-t-2 border-ink pt-3">
      <h2 className="text-body font-semibold">{label}</h2>
      <div className="mt-1.5">{children}</div>
    </section>
  );
}

function Outcomes({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 grid gap-3 border-t border-ink pt-3.5 md:grid-cols-2">{children}</div>
  );
}

export const mdxComponents = (locale: Locale): MDXComponents => ({
  a: ({ href = '', children }: ComponentProps<'a'>) =>
    /^https?:/.test(href) ? (
      <ExternalLink href={href} locale={locale}>
        {children}
      </ExternalLink>
    ) : (
      <a href={href}>{children}</a>
    ),
  h2: (props) => <h2 className="mt-11 text-lead font-semibold tracking-[-0.01em]" {...props} />,
  h3: (props) => <h3 className="mt-7 font-semibold" {...props} />,
  p: (props) => <p className="mt-3.5" {...props} />,
  ul: (props) => <ul className="mt-3.5 list-disc pl-5" {...props} />,
  ol: (props) => <ol className="mt-3.5 list-decimal pl-5" {...props} />,
  li: (props) => <li className="mt-1.5" {...props} />,
  Placeholder,
  PlaceholderText,
  DiagramPlaceholder,
  Tldr,
  Outcomes,
});
