import type { ReactNode } from 'react';

interface SectionHeadingProps {
  id: string;
  children: ReactNode;
  /** A short remark next to the heading. */
  note?: string;
}

/** Opens a home page section: a 2px ink rule across the grid, then the heading. */
export function SectionHeading({ id, children, note }: SectionHeadingProps) {
  return (
    <div className="col-span-full flex flex-wrap items-baseline gap-x-4 border-t-2 border-ink pt-3">
      <h2 id={id} className="text-body font-semibold">
        {children}
      </h2>
      {note && <p className="text-small text-ink-2">{note}</p>}
    </div>
  );
}
