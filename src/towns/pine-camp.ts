/**
 * Pine Camp: a clearing in the woods outside town, one screen of 30 x 17 tiles.
 *
 * A stream runs north to south on the right and widens into a pool. West of it lies the
 * camp: three tents in an arc (red, blue, yellow) above a campfire with two log seats, a
 * fourth, teal tent by the hollow tree to the west, and a canoe drawn up at the bottom.
 * The ranger's cabin (the farmhouse) stands in the top-left corner under the firs. A trail
 * comes in at the bottom, reaches the fire, runs east and crosses the stream on a plank
 * bridge, then climbs to the cave in the crag at the top right. The boat shed stands on
 * the east bank below the bridge. A doe grazes between the cabin and the tents.
 *
 * Both buildings and all four tents face south, so each `door` place is one tile below.
 * `describeTown(pineCamp)` prints the map with every place name.
 */
import { art as builtin } from '../art';
import { campProps, campTerrain } from '../art/camp';
import type { Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

// The camp pack's art joins the built-in registry here, so the town builds whether or not
// src/art/index.ts lists the pack yet.
const art = { ...builtin, props: { ...builtin.props, ...campProps }, terrain: { ...builtin.terrain, ...campTerrain } };

const LEGEND: Record<string, string> = {
  g: 'grass',
  m: 'meadow',
  t: 'tall-grass',
  f: 'forest-floor',
  s: 'scree',
  d: 'dirt',
  '~': 'water',
  P: 'plank-v',
};

// The stream is two tiles wide and steps a tile sideways every two to four rows, so no
// bank runs straight for more than four tiles. At the bridge (row 8) the water is in
// columns 21 and 22, and the deck runs from 20 to 23: one tile inland on each bank.
//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  ffffffffffffffffffgg~~gsssssss
  ffffffffffffffffgggg~~gsssssss
  fffffffffffffgggggg~~~gsssssss
  fgggggggggggggggggg~~ggsssssss
  fgggggggggggggggggg~~~gsssssss
  gggggggggggggggggggg~~ggssssss
  gggggggggggggggggggg~~~ggsdssg
  ggggggggggggggggggggg~~ggddggg
  fffgggggggggggggggddPPPPddgggg
  fffgggggggggggggggdgg~~ggggggg
  fffggggggggggggggddgg~~~gggggg
  ggggggggggggggggddgg~~~~gggggg
  gggggggggggdddddddgg~~~~gggggg
  ggggggggggddmmmmmmmtt~~~gggggg
  gggggggggddmmmmmmmmtt~~gffffff
  ffffffggddgggggggggg~~~gffffff
  fffffffgdggggggggggg~~ggffffff
`;

/** `kind` on every tile of a list. */
function each(kind: string, tiles: [number, number][]): PropSpec[] {
  return tiles.map((at) => ({ kind, at }));
}

const buildings: PropSpec[] = [
  { kind: 'farmhouse', at: [1, 5], id: 'ranger-cabin' },
  { kind: 'shed', at: [25, 12], id: 'boat-shed' },
  ...each('stepping-stones', [[3, 6], [3, 7], [26, 13]]),
];

const camp: PropSpec[] = [
  { kind: 'tent', at: [8, 7], id: 'tent.red' },
  { kind: 'tent-blue', at: [12, 6], id: 'tent.blue' },
  { kind: 'tent-yellow', at: [16, 7], id: 'tent.yellow' },
  { kind: 'tent-teal', at: [4, 11], id: 'tent.teal' },
  { kind: 'campfire', at: [13, 10], id: 'campfire' },
  { kind: 'log-seat', at: [10, 9], id: 'log.west' },
  { kind: 'log-seat', at: [15, 9], id: 'log.east' },
  // the stew hangs at the fire's elbow, a step from the east log
  { kind: 'cooking-pot', at: [14, 11], id: 'cooking-pot' },
  { kind: 'backpack', at: [11, 7] },
  { kind: 'sleeping-bag', at: [6, 8] },
  { kind: 'sleeping-bag', at: [2, 12] },
  { kind: 'camp-lantern', at: [15, 8], id: 'lantern.camp' },
  { kind: 'camp-lantern', at: [7, 11], id: 'lantern.west' },
  { kind: 'camp-lantern', at: [24, 12], id: 'lantern.shed' },
  { kind: 'campfire-ashes', at: [6, 13], id: 'old-fire' },
  { kind: 'woodpile', at: [14, 13] },
  { kind: 'chopping-block', at: [16, 13], id: 'chopping-block' },
  { kind: 'canoe', at: [17, 15], id: 'canoe' },
];

const woods: PropSpec[] = [
  // behind and beside the ranger's cabin
  ...each('fir', [[0, 1], [2, 1], [5, 0], [8, 2], [10, 1], [15, 1], [0, 4]]),
  ...each('fir-small', [[13, 0], [17, 1], [9, 3]]),
  ...each('birch', [[12, 2], [17, 3]]),
  // the west edge and the south-west corner
  { kind: 'hollow-tree', at: [1, 9], id: 'hollow-tree' },
  ...each('fir', [[1, 15], [5, 15]]),
  { kind: 'birch', at: [3, 16] },
  { kind: 'fir-small', at: [0, 16] },
  { kind: 'stump', at: [2, 14] },
  // the trail
  { kind: 'trail-sign', at: [7, 15], id: 'trail-sign' },
  // the crag and the east bank
  { kind: 'cave-mouth', at: [25, 4], id: 'cave' },
  { kind: 'dead-tree', at: [23, 2] },
  { kind: 'boulder-mossy', at: [28, 6] },
  { kind: 'cairn', at: [24, 6], id: 'cairn' },
  { kind: 'rock', at: [29, 2] },
  { kind: 'deer', at: [14, 3], id: 'deer' },
  { kind: 'rabbit', at: [28, 9], id: 'rabbit' },
  { kind: 'fallen-trunk', at: [26, 15], id: 'fallen-trunk' },
  ...each('fir', [[24, 15], [29, 13]]),
  { kind: 'birch', at: [24, 16] },
  { kind: 'fir-small', at: [29, 16] },
];

const details: PropSpec[] = [
  ...each('fern', [[3, 0], [14, 2], [1, 10], [27, 14], [4, 16]]),
  ...each('mushrooms', [[2, 8], [28, 16]]),
  { kind: 'flowers-white', at: [9, 12] },
  { kind: 'flowers-yellow', at: [18, 5] },
  { kind: 'grass-tuft', at: [23, 5] },
  // in the pool
  { kind: 'reeds', at: [23, 12] },
  { kind: 'lily-pads', at: [21, 12] },
  { kind: 'water-rocks', at: [20, 3] },
];

/** Pine Camp: tents round a fire in a clearing, a stream, a trail up to a cave. */
export const pineCamp: Town = defineTown(
  {
    name: 'Pine Camp',
    terrain: TERRAIN,
    legend: LEGEND,
    props: [...buildings, ...camp, ...woods, ...details],
    places: {
      trailhead: [8, 16],
      clearing: [9, 11],
      camp: [12, 11],
      'bridge.west': [19, 8],
      bridge: [21, 8],
      'bridge.east': [24, 8],
      crag: [26, 6],
      'stream.bank': [19, 11],
      landing: [16, 16],
      'east-woods': [24, 13],
    },
  },
  art,
);
