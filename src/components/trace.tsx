import { tracePath, type TraceOptions } from '@/lib/trace';

interface TraceProps extends TraceOptions {
  className?: string;
  /** Draws itself in once on load (off under reduced motion). */
  draw?: boolean;
}

/** The signature motif. Decorative: hidden from assistive technology. */
export function Trace({ className = '', draw = false, height = 100, ...options }: TraceProps) {
  return (
    <svg
      className={['trace', draw ? 'trace-draw' : '', className].filter(Boolean).join(' ')}
      viewBox={`0 0 1000 ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={tracePath({ ...options, height })} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
