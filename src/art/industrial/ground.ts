/**
 * The grounds of the industrial pack: the pale concrete of the yard, and the bed of a rail
 * siding that runs left to right. No ink: each ground's darkest line is from its own ramp.
 */
import { sprite, type Sprite } from '../../core/sprite';
import { TILE } from '../../core/types';

// ---------------------------------------------------------------------------------------
// Yard concrete: long slabs, pale steel.4, a whole tile tall. Every tile has one saw-cut
// joint of steel.3 along its bottom row, and at most one cut across it, at a different
// column in each variant; two variants are not cut at all. So slabs run 16 to 32 pixels long
// in a broken bond, and no joint lines up down the yard. Bigger and plainer than the road's
// flags. A slab may carry one mark: a glint in its top-left corner, a hairline crack, a scuff.
// ---------------------------------------------------------------------------------------

type Mark = readonly [art: string, x: number, y: number];

/** A tile of slab cut across at column `cut` (or not at all), with the marks stamped on it. */
function slab(cut: number | null, ...marks: Mark[]): Sprite {
  const rows = Array.from({ length: TILE }, (_, y) =>
    Array.from({ length: TILE }, (_, x): string => (y === TILE - 1 || x === cut ? '3' : '4')));
  for (const [art, x0, y0] of marks) {
    art.trim().split('\n').forEach((line, dy) => [...line.trim()].forEach((ch, dx) => {
      if (ch !== '.') rows[y0 + dy]![x0 + dx] = ch;
    }));
  }
  return sprite(rows.map((r) => r.join('')).join('\n'));
}

// a lit edge in the top-left corner of the slab that starts right of a cut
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

/** The six looks of a concrete tile: four cut once, each at its own column, and two uncut. */
export const concreteTiles: Sprite[] = [
  slab(3, [glint, 4, 0]),
  slab(null),
  slab(10),
  slab(7, [scuff, 11, 10]),
  slab(null, [crack, 5, 7]),
  slab(13, [glint, 14, 0]),
];

// ---------------------------------------------------------------------------------------
// The rail bed: tan ballast (cream.0) with wooden sleepers every 8 pixels and two rails,
// each a lit steel.5 head over a steel.2 web. The track sits in the middle of the tile, with two
// rows of ballast above and below it, so turf that creeps over the edge never hides a rail;
// wagons are drawn 4 pixels above their base line, so their wheels stand on the lower rail. Sleepers and rails sit on the same rows and
// columns in every variant, so the track runs on from tile to tile; only the pebbles move.
// ---------------------------------------------------------------------------------------

/** A tile of track with pebbles at the given [x, y] spots (on the ballast, clear of the sleepers). */
function track(pebbles: readonly (readonly [number, number, string])[]): Sprite {
  const sleeper = (end: boolean): string => (end ? 'aavvuaaaaavvuaaa' : 'aawvuaaaaawvuaaa');
  const rows = Array.from({ length: TILE }, (_, y) => {
    if (y === 4 || y === 10) return '5'.repeat(TILE);
    if (y === 5 || y === 11) return '2'.repeat(TILE);
    if (y < 2 || y > 13) return 'a'.repeat(TILE);
    return sleeper(y === 2 || y === 13);
  }).map((r) => r.split(''));
  for (const [x, y, ch] of pebbles) rows[y]![x] = ch;
  return sprite(rows.map((r) => r.join('')).join('\n'));
}

/** The four looks of a rail-bed tile. */
export const railTiles: Sprite[] = [
  track([[6, 0, 'b'], [14, 8, 'w'], [8, 14, 'w']]),
  track([[0, 7, 'b'], [13, 1, 'w'], [7, 12, 'b']]),
  track([[15, 9, 'b'], [7, 3, 'w']]),
  track([[1, 15, 'w'], [9, 0, 'b'], [6, 8, 'b']]),
];
