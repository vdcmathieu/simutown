/**
 * Orchard Farm: a working farm at the edge of town on a sunny day, 30 x 17 tiles.
 *
 * The farmyard is the north-west corner: the stone farmhouse, the shed and the silo stand
 * in a row and face south onto a straw-strewn yard with the hand pump, the hen house, the
 * hens, a pig, a wheelbarrow and the hay. A dirt lane leaves the yard to the east, passes
 * the door of the windmill and runs on along the field: ripe wheat with a scarecrow in it,
 * then ploughed furrows with corn, carrots and cabbages.
 *
 * South of the yard a fence with a gate closes the paddock, where two cows and two sheep
 * graze round a water trough. East of it lie the duck pond, with a bench on its north bank,
 * and the orchard: five fruit trees in a meadow, a ladder and crates of apples, and three
 * beehives by the lane. A footpath wanders from the lane down through the orchard.
 */
import type { Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

const LEGEND: Record<string, string> = {
  g: 'grass',
  m: 'meadow',
  t: 'tall-grass',
  d: 'dirt',
  '~': 'water',
  y: 'straw-yard',
  w: 'wheat',
  f: 'furrows',
};

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  ggggggggggggggggggggwwwwwfffff
  ggggggggggggggggggggwwwwwfffff
  gggggggggggggggggggwwwwwwfffff
  gggggggggggggggggggwwwwwwfffff
  gggggggggggggggggggwwwwwwfffff
  gggggggggggggggggggwwwwwwfffff
  yyyyyyyyyyyyyyddddddgggggggggg
  yyyyyyyyyyyyyygggggddddddddddd
  yyyyyyyyyyyyygggggggggdmmmmmmm
  ggggggggggggggggggggmmdmmmmmmm
  ggggggggggggggggggmmmmddmmmmmm
  ggggmmggggggggggggmmmmmdmmmmmm
  gggmmmgggggggg~~~gmmmmmdmmmmmm
  ggggmgggggggg~~~~~mmmmmddmmmmm
  ggggggggggggg~~~~~mmmmmmdmmmmm
  ttgggggggggggg~~~~mmmmmmdmmmmm
  tttgggggggggggggggmmmmmmdmmmmm
`;

/** `kind` on every tile of a list. */
function each(kind: string, tiles: [number, number][]): PropSpec[] {
  return tiles.map((at) => ({ kind, at }));
}

/** `kind` on row y, from column x0 to x1. */
function row(kind: string, x0: number, x1: number, y: number): PropSpec[] {
  return Array.from({ length: x1 - x0 + 1 }, (_, i) => ({ kind, at: [x0 + i, y] as [number, number] }));
}

const yard: PropSpec[] = [
  { kind: 'farmhouse', at: [1, 5], id: 'farmhouse' },
  { kind: 'hand-pump', at: [8, 6], id: 'pump' },
  { kind: 'shed', at: [9, 5], id: 'shed' },
  { kind: 'silo', at: [12, 5], id: 'silo' },
  { kind: 'milk-churns', at: [5, 6] },
  { kind: 'wheelbarrow', at: [6, 7], id: 'wheelbarrow' },
  { kind: 'hen-house', at: [0, 8], id: 'hen-house' },
  ...each('hen', [[2, 8], [1, 6]]),
  ...each('hen-brown', [[3, 7], [4, 9]]),
  { kind: 'pig', at: [8, 8], id: 'pig' },
  { kind: 'hay-roll', at: [9, 8] },
  { kind: 'haystack', at: [11, 8], id: 'haystack' },
  { kind: 'lamp', at: [13, 7], id: 'lamp.yard' },
  // behind the buildings
  { kind: 'pine', at: [0, 2] },
  { kind: 'tree', at: [8, 2] },
  { kind: 'bush', at: [14, 5] },
];

const field: PropSpec[] = [
  { kind: 'windmill', at: [15, 5], id: 'windmill' },
  { kind: 'scarecrow', at: [22, 3], id: 'scarecrow' },
  ...row('corn', 25, 29, 0),
  ...row('corn', 25, 29, 1),
  ...row('carrots', 25, 29, 3),
  ...row('cabbages', 25, 29, 4),
  ...row('carrots', 25, 29, 5),
];

const paddock: PropSpec[] = [
  // the fence along the yard, with the gate in it, and down the east side
  ...row('fence-h', 0, 3, 10),
  { kind: 'farm-gate', at: [4, 10], id: 'gate' },
  ...row('fence-h', 6, 10, 10),
  { kind: 'fence-h-right', at: [11, 10] },
  ...each('fence-v', [[11, 11], [11, 12], [11, 13], [11, 14], [11, 15], [11, 16]]),
  { kind: 'water-trough', at: [7, 11], id: 'trough' },
  { kind: 'cow', at: [1, 13], id: 'cow' },
  { kind: 'cow-brown', at: [6, 14], id: 'cow.brown' },
  ...each('sheep', [[9, 12], [3, 15]]),
  { kind: 'grass-tuft', at: [9, 15] },
];

const pond: PropSpec[] = [
  { kind: 'bench', at: [13, 10], id: 'pond.bench' },
  ...each('duck', [[14, 13], [16, 14]]),
  { kind: 'lily-pads', at: [15, 12] },
  { kind: 'reeds', at: [17, 15] },
  { kind: 'flowers-yellow', at: [15, 16] },
  { kind: 'flowers-white', at: [16, 9] },
];

const orchard: PropSpec[] = [
  ...each('fruit-tree', [[20, 11], [20, 14], [26, 10], [27, 13], [26, 16]]),
  { kind: 'orchard-ladder', at: [28, 13], id: 'ladder' },
  ...each('apple-crate', [[25, 14], [21, 12]]),
  { kind: 'beehive', at: [27, 8], id: 'hive.yellow' },
  { kind: 'beehive-blue', at: [28, 8], id: 'hive.blue' },
  { kind: 'beehive-red', at: [29, 8], id: 'hive.red' },
  { kind: 'flowers-pink', at: [19, 16] },
  { kind: 'flowers', at: [29, 11] },
  { kind: 'lamp', at: [21, 9], id: 'lamp.orchard' },
];

/** Orchard Farm: a farmyard, a field, a paddock and an orchard round a duck pond. */
export const orchardFarm: Town = defineTown({
  name: 'Orchard Farm',
  terrain: TERRAIN,
  legend: LEGEND,
  props: [...yard, ...field, ...paddock, ...pond, ...orchard],
  places: {
    yard: [6, 8],
    'lane.west': [0, 7],
    'lane.east': [29, 7],
    'field.edge': [22, 6],
    paddock: [5, 13],
    pond: [15, 11],
    orchard: [23, 12],
    'orchard.south': [24, 16],
  },
});
