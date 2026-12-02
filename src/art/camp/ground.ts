import { sprite, type Sprite } from '../../core/sprite';
import { flipV, type Fringe, pin, recolorFringe, turf, upright } from '../terrain/edges';
import { ground } from '../terrain/ground';

// The two grounds of the woods. Both are flat and bright, with a handful of marks a tile,
// and neither uses ink.

// ---------------------------------------------------------------------------------------
// Forest floor: dry needles and leaf mould under the trees. The base is the bare earth of
// a footpath (cream.0), so a trail runs into it without a seam; what tells them apart is
// the litter: short needles, a fallen leaf, a cone, a sprig of moss.
// ---------------------------------------------------------------------------------------

const needle = sprite(`
  w.
  .w
`);
const needleBack = sprite(`
  .w
  w.
`);
const needleDark = sprite(`
  v..
  .vv
`);
const leaf = sprite(`
  .p
  pp
`);
const leafRed = sprite(`
  zz
  .y
`);
const cone = sprite(`
  v
  u
`);
const sprig = sprite(`
  h.h
  .h.
`);

/** Six variants; no two marks across them share a row and a column. */
export const forestFloorTiles: Sprite[] = [
  ground('cream.0', [needle, 2, 2], [needleDark, 10, 4], [leaf, 6, 10], [needleBack, 13, 12]),
  ground('cream.0', [needleBack, 8, 1], [sprig, 2, 7], [needle, 12, 9], [needleDark, 5, 13]),
  ground('cream.0', [leafRed, 11, 2], [needle, 3, 5], [needleBack, 8, 11]),
  ground('cream.0', [needleDark, 1, 0], [needle, 13, 6], [cone, 6, 8], [needleBack, 10, 14]),
  ground('cream.0', [needleBack, 5, 3], [needle, 1, 12], [leaf, 12, 11]),
  ground('cream.0', [needle, 14, 0], [needleDark, 7, 6], [needleBack, 3, 9]),
];

// Where the litter meets a swept path, a few needles stray onto it. Drawn for the tile
// north of the forest floor; the other sides are the same strips turned.
const STRAY = [
  `
    ....w.......v...
    .w...w.......v..
    ..w......pp.....
  `,
  `
    .........w......
    ...v....w.....w.
    ....vv.......w..
  `,
  `
    ..w.............
    .w.....zz....w..
    ........y.....w.
  `,
].map((art) => sprite(art));

/** The forest floor's edge on a footpath: stray needles, no line. */
export const strayNeedles: Fringe = {
  n: STRAY.map((s) => pin(s, 'bl')),
  s: [2, 0, 1].map((i) => pin(flipV(STRAY[i]!), 'tl')),
  w: [1, 2, 0].map((i) => pin(upright(STRAY[i]!), 'tr')),
  e: [0, 2, 1].map((i) => pin(upright(flipV(STRAY[i]!)), 'tl')),
};

// ---------------------------------------------------------------------------------------
// Scree: pale broken rock at the foot of a crag. Flat steel.4 with a few loose stones a
// tone darker, each on a slate underside, a hairline crack and now and then a warm pebble.
// No white in it: white chips on pale grey read as snow.
// ---------------------------------------------------------------------------------------

const stone = sprite(`
  .33.
  3333
  .22.
`);
const chip = sprite(`
  3
  2
`);
const crack = sprite(`
  33.
  ..3
`);
const grit = sprite('3.3');
const pebble = sprite(`
  aa
  .2
`);

/** Four variants; marks sit on different rows and columns in each. */
export const screeTiles: Sprite[] = [
  ground('steel.4', [stone, 2, 2], [grit, 10, 5], [chip, 12, 11], [crack, 4, 12]),
  ground('steel.4', [chip, 3, 4], [crack, 12, 1], [stone, 9, 8]),
  ground('steel.4', [pebble, 6, 1], [stone, 1, 9], [grit, 10, 14]),
  ground('steel.4', [crack, 7, 6], [pebble, 13, 8], [stone, 5, 12]),
];

/** Rubble creeping over lower ground: the turf's lumps in stone, closed by a darker line that is slate on the shaded sides. */
export const rubble: Fringe = recolorFringe(turf, { 'moss.2': 'steel.4', 'moss.1': 'steel.3', 'moss.0': 'steel.2' });
