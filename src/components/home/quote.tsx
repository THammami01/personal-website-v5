'use client';

import { useEffect, useRef, useState } from 'react';

interface QuoteProps {
  text: string;
  /** Who said it, so that screen readers can tell the buttons apart. */
  name: string;
  more: string;
  less: string;
}

/** About three lines. Only the first paint relies on this guess, then the text is measured. */
const THREE_LINES = 140;

/** A quote cut to three lines, with a button for the rest. Without JavaScript all of it shows. */
export function Quote({ text, name, more, less }: QuoteProps) {
  const quote = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [isCut, setIsCut] = useState(text.length > THREE_LINES);

  useEffect(() => {
    const p = quote.current;
    if (!p || open) return;
    const observer = new ResizeObserver(() => {
      setIsCut(p.scrollHeight - p.clientHeight > 1);
    });
    observer.observe(p);
    return () => {
      observer.disconnect();
    };
  }, [open]);

  return (
    <>
      <blockquote lang="en" className="mt-3 max-w-prose">
        <p ref={quote} className={open ? undefined : '[[data-js]_&]:line-clamp-3'}>
          {text}
        </p>
      </blockquote>
      {isCut && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open);
          }}
          className="read-more -mb-3 inline-flex min-h-11 items-center text-small underline decoration-ink decoration-1 underline-offset-[0.25em] hover:decoration-signal hover:decoration-2"
        >
          {open ? less : more}
          <span className="sr-only">: {name}</span>
        </button>
      )}
    </>
  );
}
