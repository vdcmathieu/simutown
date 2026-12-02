/**
 * The boards of the buildings pack: three small towns of 30 x 17 tiles that line the new
 * presets up on a street, with townsfolk at their doors for scale.
 *
 * - `high-street`: grass and cobble. The inn, the chapel, two houses, the cobbler and the
 *   fishmonger face the road; the flower shop, the surgery and the smithy stand across it
 *   beside the old cafe.
 * - `farm-harbour`: the barn, the stable, the thatched cottage, the log cabin and the
 *   granary along a dirt track, and the boathouse on the sand by the water.
 * - `winter-row`: the five snow-roofed buildings on a paved street with a side road. The kit
 *   has no snow ground, so the board is all paving and has no lawn or trees.
 *
 * Only grounds that already exist are used. Every board is shown at noon and at 20:30.
 *
 * Each board also has people behind the buildings, to show the depth sorting: one on the
 * first free row behind a roof (the ridge hides all of them, or all but 2 pixels of hair
 * behind a one-storey chapel), and one half a tile past the end of a building, half hidden.
 */
import { defineTown, type PropSpec } from '../../src/world';
import type { Board } from '../pack';

const W = 30;
const H = 17;

/** A 30 x 17 map from a function of the tile. */
const map = (at: (x: number, y: number) => string): string =>
  Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => at(x, y)).join('')).join('\n');

/** A row of buildings: `[kind, left tile]` pairs standing on one base row. */
const row = (base: number, ...items: [string, number][]): PropSpec[] => items.map(([kind, x]) => ({ kind, at: [x, base] }));

const highStreet = defineTown({
  name: 'High Street',
  // the road on rows 7 to 9, a second pavement on rows 15 and 16
  terrain: map((_x, y) => ((y >= 7 && y <= 9) || y >= 15 ? 'c' : 'g')),
  legend: { g: 'grass', c: 'cobble' },
  props: [
    // the three slim houses at the east end stand wall to wall, as a terrace
    ...row(6, ['inn', 0], ['chapel', 8], ['townhouse-plum', 14], ['house-rose', 20], ['cobbler', 23], ['fishmonger', 26]),
    ...row(14, ['flower-shop', 1], ['surgery', 8], ['smithy', 14], ['cafe', 21]),
    { kind: 'lamp', at: [8, 9] },
    { kind: 'lamp', at: [20, 9] },
    { kind: 'bench', at: [26, 9] },
    { kind: 'tree', at: [27, 13] },
    { kind: 'flowers-pink', at: [7, 11] },
    { kind: 'flowers-yellow', at: [13, 11] },
    { kind: 'barrel', at: [20, 14] },
  ],
});

const farmHarbour = defineTown({
  name: 'Farm and Harbour',
  terrain: map((x, y) => {
    if (y >= 15 && x >= 15) return 'w';
    if (y === 14 && x >= 16) return 's';
    // the track: along the farm doors, then down to the beach
    if (y === 8 && x >= 1 && x <= 26) return 'd';
    if (x === 15 && y >= 9 && y <= 11) return 'd';
    if (x === 16 && y >= 11 && y <= 13) return 'd';
    if (y >= 11 && y <= 12 && x >= 2 && x <= 6) return 'o';
    if (y >= 10 && x <= 12) return 'm';
    return 'g';
  }),
  legend: { g: 'grass', m: 'meadow', d: 'dirt', o: 'soil', s: 'sand', w: 'water' },
  props: [
    ...row(7, ['barn', 1], ['stable', 8], ['cottage-thatch', 14], ['log-cabin', 19], ['granary', 24]),
    ...row(13, ['boathouse', 21]),
    { kind: 'pine', at: [29, 6] },
    { kind: 'pine', at: [29, 10] },
    { kind: 'cabbages', at: [2, 11] },
    { kind: 'cabbages', at: [3, 11] },
    { kind: 'sprouts', at: [4, 11] },
    { kind: 'sprouts', at: [5, 11] },
    { kind: 'pumpkins', at: [6, 11] },
    { kind: 'cabbages', at: [2, 12] },
    { kind: 'sprouts', at: [3, 12] },
    { kind: 'pumpkins', at: [4, 12] },
    { kind: 'cabbages', at: [5, 12] },
    { kind: 'sprouts', at: [6, 12] },
    { kind: 'cart', at: [9, 11] },
    { kind: 'well', at: [10, 14] },
    { kind: 'fruit-tree', at: [1, 16] },
    { kind: 'barrel', at: [26, 13] },
    { kind: 'barrel', at: [20, 14] },
    { kind: 'crate', at: [28, 14] },
  ],
});

const winterRow = defineTown({
  name: 'Winter Row',
  // a paved street: flagstones between two pavements, and a side road down to the south
  terrain: map((x, y) => ((y >= 8 && y <= 10) || (y > 10 && x >= 22 && x <= 24) ? 'r' : 'c')),
  legend: { c: 'cobble', r: 'road' },
  props: [
    ...row(7, ['cottage-snow', 1], ['cabin-snow', 6], ['bakery-snow', 12], ['townhouse-snow', 18], ['chapel-snow', 23]),
    { kind: 'lamp', at: [5, 11] },
    { kind: 'lamp', at: [17, 11] },
    { kind: 'fountain', at: [10, 14] },
    { kind: 'bench', at: [6, 14] },
    { kind: 'lamp', at: [26, 11] },
    { kind: 'cart', at: [27, 14] },
    { kind: 'crate', at: [26, 15] },
    { kind: 'barrel', at: [20, 14] },
    { kind: 'barrel', at: [11, 7] },
  ],
});

const boards: Board[] = [
  {
    name: 'high-street',
    town: highStreet,
    hours: [12, 20.5],
    actors: [
      // at the doors of the north side
      { character: 'otto', at: [3, 7] },
      { character: 'noor', at: [10, 7] },
      { character: 'mira', at: [17, 7], dir: 'up' },
      { character: 'pia', at: [21, 7] },
      { character: 'bo', at: [24, 7], dir: 'left' },
      { character: 'yuki', at: [27, 7] },
      // crossing the road
      { character: 'raj', at: [14, 9], dir: 'right' },
      // at the doors of the south side
      { character: 'zara', at: [5, 15] },
      { character: 'emil', at: [11, 15] },
      { character: 'tomas', at: [15, 15], dir: 'left' },
      { character: 'ana', at: [23, 15] },
      // behind the chapel, on the first free row: 2 pixels of hair above the ridge
      { character: 'idris', at: [9, 3] },
      // half a tile past the end of the chapel, and behind the surgery
      { character: 'lin', at: [12.5, 3], dir: 'right' },
      { character: 'kofi', at: [9, 11] },
    ],
  },
  {
    name: 'farm-harbour',
    town: farmHarbour,
    hours: [12, 20.5],
    actors: [
      { character: 'otto', at: [3, 8] },
      { character: 'idris', at: [9, 8], dir: 'left' },
      { character: 'pia', at: [16, 8] },
      { character: 'emil', at: [21, 8], dir: 'up' },
      { character: 'zara', at: [25, 8] },
      { character: 'kofi', at: [8, 13], dir: 'right' },
      { character: 'tomas', at: [22, 14], dir: 'right' },
      { character: 'yuki', at: [25, 14], dir: 'left' },
      // behind the stable, on the first free row: the thatch hides all of them
      { character: 'raj', at: [10, 5] },
      // half a tile past the ends of the stable and of the log cabin
      { character: 'noor', at: [12.5, 5], dir: 'right' },
      { character: 'mira', at: [18.5, 5], dir: 'left' },
    ],
  },
  {
    name: 'winter-row',
    town: winterRow,
    hours: [12, 20.5],
    actors: [
      { character: 'ana', at: [2, 8] },
      { character: 'raj', at: [7, 8], dir: 'right' },
      { character: 'bo', at: [15, 8] },
      { character: 'zara', at: [20, 8], dir: 'up' },
      { character: 'noor', at: [25, 8] },
      { character: 'lin', at: [13, 12], dir: 'left' },
      { character: 'kofi', at: [9, 12], dir: 'right' },
      // behind the bakery, on the first free row (hidden), and half past its end
      { character: 'emil', at: [14, 4] },
      { character: 'pia', at: [16.5, 4], dir: 'right' },
      // behind the chapel: 2 pixels of hair above the ridge
      { character: 'otto', at: [24, 4] },
    ],
  },
];

export default boards;
