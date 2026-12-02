/**
 * The grounds of the industrial pack: the pale concrete of the yard, and the bed of a rail
 * siding that runs left to right. No ink: each ground's darkest line is from its own ramp.
 */
import { sprite, type Sprite } from '../../core/sprite';
import { TILE } from '../../core/types';

// ---------------------------------------------------------------------------------------
// Yard concrete: square slabs a tile across, pale steel.4, with a saw-cut joint of steel.3
// along the bottom and the right of every tile. Bigger and plainer than the road's flags.
// A slab may carry one mark: a glint in its top-left corner, a hairline crack, a scuff.
// ---------------------------------------------------------------------------------------

type Mark = readonly [art: string, x: number, y: number];

/** A slab with its two joints and the marks stamped on it. */
function slab(...marks: Mark[]): Sprite {
  const rows = Array.from({ length: TILE }, (_, y) => (y === TILE - 1 ? '3'.repeat(TILE) : `${'4'.repeat(TILE - 1)}3`).split(''));
  for (const [art, x0, y0] of marks) {
    art.trim().split('\n').forEach((line, dy) => [...line.trim()].forEach((ch, dx) => {
      if (ch !== '.') rows[y0 + dy]![x0 + dx] = ch;
    }));
  }
  return sprite(rows.map((r) => r.join('')).join('\n'));
}

const glint = `
  55
  5.
`;
const crack = `
  3..
  .3.
  .33
`;
const scuff = `
  33.
  .33
`;

/** The five looks of a concrete slab. Two are plain, so a yard stays quiet. */
export const concreteTiles: Sprite[] = [
  slab(),
  slab([glint, 1, 1]),
  slab(),
  slab([crack, 9, 8]),
  slab([scuff, 4, 11]),
];

// ---------------------------------------------------------------------------------------
// The rail bed: tan ballast (cream.0) with wooden sleepers every 8 pixels and two rails,
// each a lit steel.5 head over a steel.2 web. The lower rail lies 2 pixels above the
// foot of the tile, so a wagon standing on the tile has its wheels on it. Sleepers and rails sit on the same rows and
// columns in every variant, so the track runs on from tile to tile; only the pebbles move.
// ---------------------------------------------------------------------------------------

/** A tile of track with pebbles at the given [x, y] spots (on the ballast, clear of the sleepers). */
function track(pebbles: readonly (readonly [number, number, string])[]): Sprite {
  const sleeper = (edge: boolean): string => (edge ? 'aavvuaaaaavvuaaa' : 'aawvuaaaaawvuaaa');
  const rows = Array.from({ length: TILE }, (_, y) => {
    if (y === 6 || y === 12) return '5'.repeat(TILE);
    if (y === 7 || y === 13) return '2'.repeat(TILE);
    if (y < 4) return 'a'.repeat(TILE);
    return sleeper(y === 4 || y === 15);
  }).map((r) => r.split(''));
  for (const [x, y, ch] of pebbles) rows[y]![x] = ch;
  return sprite(rows.map((r) => r.join('')).join('\n'));
}

/** The four looks of a rail-bed tile. */
export const railTiles: Sprite[] = [
  track([[6, 0, 'b'], [14, 9, 'w'], [8, 2, 'w']]),
  track([[0, 10, 'b'], [13, 1, 'w'], [7, 14, 'b']]),
  track([[15, 9, 'b'], [7, 3, 'w']]),
  track([[1, 2, 'w'], [9, 0, 'b'], [6, 10, 'b']]),
];
