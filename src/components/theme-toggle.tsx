'use client';

import { useSyncExternalStore } from 'react';

const EVENT = 'themechange';
const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

function subscribe(onChange: () => void) {
  const query = darkQuery();
  query.addEventListener('change', onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    query.removeEventListener('change', onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function isDark() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === 'dark' : darkQuery().matches;
}

function setTheme(next: 'light' | 'dark') {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be unavailable (private mode). The choice then lasts for this page only.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function ThemeToggle({ label }: { label: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle() {
    const next = dark ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('startViewTransition' in document && !reduce) {
      document.startViewTransition(() => {
        setTheme(next);
      });
    } else {
      setTheme(next);
    }
  }

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={toggle}
      className="theme-toggle inline-flex items-center gap-2 whitespace-nowrap"
    >
      <span
        aria-hidden="true"
        className={`size-[11px] border-[1.5px] border-current ${dark ? 'bg-current' : ''}`}
      />
      {label}
    </button>
  );
}
