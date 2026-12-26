'use client';

import { useEffect, useRef, useState } from 'react';

interface CopyEmailProps {
  email: string;
  label: string;
  done: string;
  announce: string;
}

export function CopyEmail({ email, label, done, announce }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
    }, 2200);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void copy()}
        data-copied={copied ? '' : undefined}
        className="copy-email inline-flex min-h-11 items-baseline py-3 text-small"
      >
        <span className="inline-flex items-center gap-1.5 text-ink underline decoration-rule decoration-1 underline-offset-[0.25em] hover:decoration-signal">
          {copied ? done : label}
          <svg
            data-copy-ok
            viewBox="0 0 16 16"
            width="14"
            height="14"
            aria-hidden="true"
            className="text-signal-text"
          >
            <path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? announce : ''}
      </span>
    </>
  );
}
