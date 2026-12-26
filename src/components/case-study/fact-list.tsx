import { Fact } from '@/components/placeholder';
import type { Fact as FactValue } from '@/content/placeholder';

/** Facts joined with commas, e.g. a stack list. */
export function FactList({ values }: { values: readonly FactValue[] }) {
  return values.map((value, i) => (
    <span key={i}>
      {i > 0 && ', '}
      <Fact value={value} />
    </span>
  ));
}
