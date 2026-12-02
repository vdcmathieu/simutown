/**
 * Maple Row: one street and a small park in October, 30 x 17 tiles.
 *
 * Three buildings stand along the north side and face south onto the paved street
 * (rows 6-8): a blue cottage, the cafe and a brick house, each with a carved pumpkin by
 * its door. Between the cafe and the brick house the harvest is laid out on a table, with
 * a crate of squash, a basket of apples and a heap of pumpkins beside it.
 *
 * The park fills the south half, its lawn strewn with fallen leaves. A footpath leaves
 * the street between two lamps (`park.gate`), wanders down to a clearing where a bonfire
 * of leaves burns in front of a bench, and goes on to the south edge. West of the path
 * stand the turning oak and the red maple, with a barrow of raked leaves and three leaf
 * piles between them; east of it the golden birches, a bare tree and a fallen log.
 */
import type { Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

const LEGEND: Record<string, string> = { g: 'grass', l: 'leaf-litter', '=': 'cobble', d: 'dirt' };

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  ggggglllggggggglllllgggggggllg
  ggggglllgggggglllllllggggggllg
  ggggglllggggggglllllllgggggllg
  gggggllggggggglllllllgggggglll
  ggggglllgggggglllllllggggggllg
  ggggglllggggggllllllllgggggllg
  ==============================
  ==============================
  ==============================
  glllllllllllgggdgggllllllllllg
  lllllllllllllggddgllllllllllll
  lllllllllllllgggddlllllllllllg
  glllllllllllllllddddllllllllll
  gglllllllllllllllddddlllllllgg
  gggllllllllllllllddddlllllllgg
  ggggllllllllllllggdgllllllgggg
  gggggglllllllllgggdgglllllgggg
`;

/** `kind` on every tile of a list. */
function each(kind: string, tiles: [number, number][]): PropSpec[] {
  return tiles.map((at) => ({ kind, at }));
}

const street: PropSpec[] = [
  { kind: 'cottage-blue', at: [1, 5], id: 'cottage' },
  { kind: 'cafe', at: [8, 5], id: 'cafe' },
  { kind: 'house-brick', at: [22, 5], id: 'brick-house' },
  // a carved pumpkin by every door
  { kind: 'pumpkin-lantern', at: [3, 6], id: 'cottage.lantern' },
  { kind: 'pumpkin-lantern', at: [11, 6], id: 'cafe.lantern' },
  { kind: 'pumpkin-lantern', at: [24, 6], id: 'brick-house.lantern' },
  { kind: 'pumpkin', at: [9, 6] },
  // the harvest stand
  { kind: 'squash-crate', at: [14, 6] },
  { kind: 'harvest-table', at: [16, 6], id: 'stand' },
  { kind: 'apple-basket', at: [19, 6], id: 'apples' },
  { kind: 'pumpkin-pile', at: [19, 5] },
  // between and behind the buildings
  { kind: 'tree-golden', at: [6, 3] },
  { kind: 'berry-bush', at: [5, 5] },
  { kind: 'tree-orange', at: [17, 4] },
  { kind: 'tree-golden', at: [20, 2] },
  { kind: 'bush-autumn', at: [15, 5] },
  { kind: 'maple-red', at: [28, 4] },
  { kind: 'bush-autumn', at: [27, 5] },
  { kind: 'lamp', at: [7, 6] },
  { kind: 'lamp', at: [21, 6] },
  // after the rain
  { kind: 'rain-puddle', at: [4, 7] },
  { kind: 'rain-puddle', at: [22, 7] },
];

const park: PropSpec[] = [
  { kind: 'lamp', at: [14, 9] },
  { kind: 'lamp', at: [16, 9] },
  // the clearing
  { kind: 'leaf-bonfire', at: [18, 13], id: 'bonfire' },
  { kind: 'bench', at: [19, 11], id: 'bench' },
  { kind: 'pumpkin', at: [21, 11] },
  // west of the path: the oak, the maple and the raking
  { kind: 'oak-autumn', at: [5, 12], id: 'oak' },
  { kind: 'maple-red', at: [11, 11], id: 'maple' },
  { kind: 'tree-orange', at: [1, 10] },
  { kind: 'tree-orange', at: [13, 15] },
  { kind: 'leaf-barrow', at: [8, 13], id: 'barrow' },
  { kind: 'leaf-pile', at: [7, 15] },
  { kind: 'leaf-pile-red', at: [11, 14] },
  { kind: 'leaf-pile-gold', at: [22, 13] },
  { kind: 'bush-autumn', at: [0, 13] },
  { kind: 'berry-bush', at: [1, 15] },
  { kind: 'stump', at: [3, 14] },
  // east of the path: birches, a bare tree, a log
  { kind: 'tree-golden', at: [23, 11] },
  { kind: 'tree-golden', at: [27, 14] },
  { kind: 'bare-tree', at: [26, 10] },
  { kind: 'log', at: [24, 15] },
  { kind: 'berry-bush', at: [28, 11] },
  // on the ground
  ...each('acorns', [[4, 13], [7, 12]]),
  // a few thicker drifts, each under the tree that shed it
  ...each('fallen-leaves-red', [[10, 12], [28, 5]]),
  ...each('fallen-leaves-gold', [[24, 12], [26, 15], [7, 4]]),
  ...each('mushrooms-brown', [[2, 13], [25, 14]]),
];

/** Maple Row in autumn: a street of three buildings over a park of fallen leaves. */
export const mapleRow: Town = defineTown({
  name: 'Maple Row',
  terrain: TERRAIN,
  legend: LEGEND,
  props: [...street, ...park],
  places: {
    'street.west': [1, 7],
    'street.east': [28, 7],
    street: [13, 7],
    'park.gate': [15, 9],
    'park.clearing': [19, 14],
    'park.oak': [5, 13],
    'park.maple': [11, 12],
    'park.south': [18, 16],
  },
});
