/** Which section of the lap each case study shows, by its order. Purely visual. */
const ranges: readonly (readonly [number, number])[] = [
  [0.36, 0.7],
  [0.08, 0.42],
  [0.6, 0.94],
];

export function traceRange(order: number): readonly [number, number] {
  return ranges[(order - 1) % ranges.length] ?? [0, 1];
}

/** Names shared by the card and the case study header, so the view transition morphs one into the other. */
export const transitionNames = (slug: string) => ({
  title: `cs-title-${slug}`,
  trace: `cs-trace-${slug}`,
});
