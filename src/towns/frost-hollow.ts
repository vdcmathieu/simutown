/**
 * Frost Hollow: a snowy village green with a frozen pond, 30 x 17 tiles, one screen.
 *
 * Three buildings stand along the north side and face south: a blue cottage, the cafe on
 * a swept strip of paving, and a brick house, with snowy pines and a bare tree between
 * them. A trodden path runs past their doors from the west edge to the east edge. A
 * branch leaves it beside the cafe, goes down the west side of the green, sends a spur
 * to the pond's west bank and leaves by the south edge between two short fences.
 *
 * The pond in the middle is frozen: people walk on it, a sled is left on it, and a hole
 * is cut in the ice near its east bank. West of the branch is the play corner, with two
 * snowmen, a pile of snowballs, two sleds and a trail of boot prints that comes up from
 * the south edge and turns east to the path. East of the pond is the fireside: a bench,
 * a lamp, the brazier and the decorated fir. The wood yard is in the south-east corner:
 * the woodshed, a stack of firewood and a log behind a fence. Ice lanterns mark the path
 * and the banks.
 *
 * `describeTown(frostHollow)` prints the map with every place name.
 */
import { art } from '../art';
import { winterProps, winterTerrain } from '../art/winter';
import type { ArtRegistry, Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

// The pack's art joins the registry the town is checked against, so the town builds
// whether or not the built-in registry lists the pack yet.
const withWinter: ArtRegistry = {
  ...art,
  props: { ...art.props, ...winterProps },
  terrain: { ...art.terrain, ...winterTerrain },
};

const LEGEND: Record<string, string> = {
  '.': 'snow',
  p: 'snow-path',
  i: 'ice',
  '=': 'cobble',
};

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  ..............................
  ..............................
  ..............................
  ..............................
  ..............................
  ..p....=======.........p......
  ppppppp=======pppppppppppppppp
  .........p....................
  .........p.....iiiii..........
  .........pp...iiiiiii.........
  ..........p..iiiiiiiii........
  ..........pppiiiiiiiiii.......
  ..........p...iiiiiiii........
  .........pp....iiiiii.........
  .........p....................
  .........p....................
  .........p....................
`;

/** `kind` on every tile of a list. */
function each(kind: string, tiles: [number, number][]): PropSpec[] {
  return tiles.map((at) => ({ kind, at }));
}

const buildings: PropSpec[] = [
  { kind: 'cottage-blue', at: [1, 4], id: 'cottage' },
  { kind: 'cafe', at: [8, 4], id: 'cafe' },
  { kind: 'house-brick', at: [22, 4], id: 'brick-house' },
  { kind: 'shed', at: [26, 15], id: 'woodshed' },
];

const north: PropSpec[] = [
  // trees behind and between the houses
  ...each('snowy-pine', [[5, 3], [14, 3], [19, 2], [27, 3]]),
  { kind: 'snowy-bare-tree', at: [17, 4], id: 'bare-tree.north' },
  { kind: 'snowy-bush', at: [0, 4] },
  { kind: 'snowy-lamp', at: [7, 4], id: 'lamp.cafe' },
  { kind: 'snowy-lamp', at: [21, 4], id: 'lamp.brick-house' },
  // the snow swept off the cafe's paving
  { kind: 'snow-pile', at: [14, 5], id: 'snow-pile' },
];

const playCorner: PropSpec[] = [
  { kind: 'snowman', at: [3, 9], id: 'snowman' },
  { kind: 'snowman-hat', at: [6, 11], id: 'snowman.hat' },
  { kind: 'snowballs', at: [4, 11], id: 'snowballs' },
  { kind: 'sled-blue', at: [1, 12], id: 'sled.blue' },
  { kind: 'sled-teal', at: [5, 8], id: 'sled.teal' },
  // one trail: up from the south edge, then east past the snowman to the path
  ...each('snow-footprints', [[4, 16], [4, 15], [4, 14], [4, 13]]),
  ...each('snow-footprints-across', [[5, 12], [6, 12], [7, 12], [8, 12], [9, 12]]),
  { kind: 'snowy-bare-tree', at: [1, 9], id: 'bare-tree.west' },
  { kind: 'ice-lantern', at: [8, 8] },
  { kind: 'ice-lantern', at: [8, 13] },
];

const pond: PropSpec[] = [
  { kind: 'ice-hole', at: [19, 11], id: 'ice-hole' },
  { kind: 'sled', at: [14, 12], id: 'sled' },
  { kind: 'ice-lantern', at: [12, 9] },
  { kind: 'ice-lantern', at: [22, 13] },
  { kind: 'snowy-rock', at: [12, 13] },
  { kind: 'snowy-bush', at: [21, 8] },
];

const fireside: PropSpec[] = [
  { kind: 'snowy-bench', at: [23, 9], id: 'bench' },
  { kind: 'snowy-lamp', at: [25, 9], id: 'lamp.bench' },
  { kind: 'brazier', at: [24, 11], id: 'brazier' },
  { kind: 'fir-lights', at: [27, 10], id: 'fir' },
  { kind: 'ice-lantern', at: [29, 11] },
  { kind: 'snowy-pine', at: [28, 8] },
];

const woodyard: PropSpec[] = [
  // a fence along the north and west sides of the yard, meeting at a corner
  { kind: 'snowy-fence-h-left', at: [21, 14] },
  ...each('snowy-fence-h', [[22, 14], [23, 14]]),
  { kind: 'snowy-fence-h-right', at: [24, 14] },
  ...each('snowy-fence-v', [[21, 15], [21, 16]]),
  { kind: 'snowy-firewood', at: [23, 15], id: 'firewood' },
  { kind: 'snowy-log', at: [22, 16] },
];

const south: PropSpec[] = [
  { kind: 'snowy-bare-tree', at: [5, 15], id: 'bare-tree.south' },
  { kind: 'snowy-rock', at: [3, 15] },
  { kind: 'snowy-pine', at: [12, 16] },
  { kind: 'snowy-bush', at: [16, 15] },
  // two short fences flank the path where it leaves the green
  { kind: 'snowy-fence-v-top', at: [8, 15] },
  { kind: 'snowy-fence-v', at: [8, 16] },
  { kind: 'snowy-fence-v-top', at: [10, 15] },
  { kind: 'snowy-fence-v', at: [10, 16] },
];

/** Frost Hollow, a snowy village green with a frozen pond. */
export const frostHollow: Town = defineTown(
  {
    name: 'Frost Hollow',
    terrain: TERRAIN,
    legend: LEGEND,
    props: [...buildings, ...north, ...playCorner, ...pond, ...fireside, ...woodyard, ...south],
    places: {
      green: [6, 10],
      'path.west': [0, 6],
      'path.east': [29, 6],
      'path.south': [9, 16],
      'pond.west': [12, 11],
      'pond.middle': [17, 10],
      'pond.south': [17, 14],
      fireside: [24, 13],
      yard: [25, 16],
    },
  },
  withWinter,
);
