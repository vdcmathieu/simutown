/**
 * The boards of the buildings pack: three small towns of 30 x 17 tiles that line the new
 * presets up on a street, with townsfolk at their doors for scale.
 *
 * - `high-street`: grass and cobble. The inn, the chapel, two houses, the cobbler and the
 *   fishmonger face the road; the flower shop, the surgery and the smithy stand across it
 *   beside the old cafe.
 * - `farm-harbour`: the barn, the stable, the thatched cottage, the log cabin and the
 *   granary along a dirt track, and the boathouse on the sand by the water.
 * - `winter-row`: the five snow-roofed buildings on a paved street.
 *
 * Only grounds that already exist are used. Every board is shown at noon and at 20:30.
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
  // a paved street: flagstones between two pavements, and a little green at the far end
  terrain: map((x, y) => (y >= 8 && y <= 10 ? 'r' : y >= 13 && x >= 22 ? 'g' : 'c')),
  legend: { g: 'grass', c: 'cobble', r: 'road' },
  props: [
    ...row(7, ['cottage-snow', 1], ['cabin-snow', 6], ['bakery-snow', 12], ['townhouse-snow', 18], ['chapel-snow', 23]),
    { kind: 'lamp', at: [5, 11] },
    { kind: 'lamp', at: [17, 11] },
    { kind: 'fountain', at: [10, 14] },
    { kind: 'bench', at: [6, 14] },
    { kind: 'pine', at: [24, 15] },
    { kind: 'pine', at: [27, 14] },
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
    ],
  },
];

export default boards;
