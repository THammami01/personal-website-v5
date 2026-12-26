import { isPlaceholder, type Fact as FactValue } from '@/content/placeholder';
import { isProduction } from '@/lib/env';

interface PlaceholderProps {
  /** What is missing, e.g. "availability". */
  label?: string;
  className?: string;
}

/**
 * The one way to show missing content. Always labelled "Placeholder" so it never
 * looks like a fact. The production build fails as soon as one would be rendered.
 */
export function Placeholder({ label, className = '' }: PlaceholderProps) {
  const text = `Placeholder${label ? `: ${label}` : ''}`;
  if (isProduction) {
    throw new Error(`A placeholder would reach a production page: "${text}"`);
  }
  return (
    <span data-placeholder className={`placeholder-mark ${className}`.trim()}>
      {text}
    </span>
  );
}

/** Renders a content value: real text as is, a placeholder through <Placeholder>. */
export function Fact({ value }: { value: FactValue }) {
  return isPlaceholder(value) ? <Placeholder label={value.placeholder} /> : value;
}
