// Writes the ground of every page (docs/design.md, "Ground"): small crosses, scattered at random
// on a 48px grid. The seed makes every run the same, and the tile repeats without a seam.
// No dependencies.
import { writeFile } from 'node:fs/promises';

const CELL = 48;
const COLUMNS = 24;
const TILE = CELL * COLUMNS;
/** The density changes over patches of this many cells. */
const PATCH = 6;
const ARMS = [2, 3, 3, 4, 6];

function seeded(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const patches = COLUMNS / PATCH;
const randomPatch = seeded(8);
const densities = Array.from({ length: patches * patches }, () => randomPatch());
const densityAt = (i, j) => densities[(i % patches) + (j % patches) * patches];
const mix = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);

/** Between 0 and 1, blended from patch to patch and across the edges of the tile. */
function density(column, row) {
  const i = Math.floor(column / PATCH);
  const j = Math.floor(row / PATCH);
  const u = column / PATCH - i;
  const top = mix(densityAt(i, j), densityAt(i + 1, j), u);
  const bottom = mix(densityAt(i, j + 1), densityAt(i + 1, j + 1), u);
  return mix(top, bottom, row / PATCH - j);
}

const random = seeded(6);
let d = '';
for (let row = 0; row < COLUMNS; row++) {
  for (let column = 0; column < COLUMNS; column++) {
    if (random() >= 0.25 + 0.6 * density(column + 0.5, row + 0.5)) continue;
    const arm = ARMS[Math.floor(random() * ARMS.length)];
    const x = (column + 0.5) * CELL;
    const y = (row + 0.5) * CELL;
    d += `M${x - arm} ${y}h${2 * arm}M${x} ${y - arm}v${2 * arm}`;
  }
}

await writeFile(
  'src/images/crosses.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}"><path stroke="#000" d="${d}"/></svg>\n`,
);
