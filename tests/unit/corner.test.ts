import { describe, expect, it } from 'vitest';
import { corner, stepHeights } from '@/lib/corner';

/** Heights along a line. A smaller number is higher up in the graph, so faster. */
const heights = (d: string) => [...d.matchAll(/ ([\d.]+)/g)].map((m) => Number(m[1]));
const last = (d: string) => heights(d).at(-1) ?? NaN;

describe('corner', () => {
  it('ends in the order that the text claims: with AI, braked early, braked late', () => {
    expect(last(corner.withAi)).toBeLessThan(last(corner.early));
    expect(last(corner.early)).toBeLessThan(last(corner.late));
  });

  it('gives AI the same way in: its line starts at the slowest point of the corner', () => {
    expect(heights(corner.withAi)[0]).toBeCloseTo(Math.max(...heights(corner.early)), 0);
  });

  it('is slowest at the second step, where the decision is made', () => {
    expect(stepHeights).toHaveLength(4);
    expect(Math.max(...stepHeights)).toBe(stepHeights[1]);
  });
});
