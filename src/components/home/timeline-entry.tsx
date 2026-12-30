import type { ReactNode } from 'react';

interface TimelineEntryProps {
  period: string;
  place?: string | undefined;
  org: string;
  role: string;
  /** A link below the role. */
  action?: ReactNode;
  /** What stands below the organization. */
  children?: ReactNode;
}

/** One dated row on the page grid: dates and place, then the organization, then the role. */
export function TimelineEntry({ period, place, org, role, action, children }: TimelineEntryProps) {
  return (
    <li className="col-span-full grid grid-cols-subgrid gap-y-2 border-b border-rule pt-4.5 pb-5.5 lg:items-baseline">
      <div className="col-span-full lg:col-[1/4] lg:row-span-2">
        <p>{period}</p>
        {place && <p className="text-small text-ink-2">{place}</p>}
      </div>
      <h3 className="col-span-full text-lead font-semibold tracking-[-0.012em] lg:col-[4/9]">
        {org}
      </h3>
      <div className="col-span-full grid content-start justify-items-start gap-1 lg:col-[9/13]">
        <p>{role}</p>
        {action}
      </div>
      {children}
    </li>
  );
}
