/**
 * Gull Harbor: a fishing harbour and its beach on one screen, 30 x 17 tiles.
 *
 * The quay (rows 6-7) runs along the top of the water, under a cafe, a blue cottage and the
 * net shed, with the fish stall and the day's catch on it. In the west a stone mole
 * (columns 0-3, rows 8-11) carries the lighthouse. A plank pier leaves the quay at column 9
 * and ends in a small head (row 13) under the harbour flag, with a rowing boat moored on its east side; the fishing
 * boat lies against the quay wall and a sailing boat rides further out, between two buoys.
 * East of column 19 the quay gives way to the beach: dry sand, a strip of wet sand where the
 * waves reach, umbrellas, deck chairs and a boat drawn up above the tide line.
 *
 * Every building faces south, so its door place is on the quay, one tile below its front.
 */
import { art as builtin } from '../art';
import { harborProps, harborTerrain } from '../art/harbor';
import type { Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

// The town checks its names against the built-in art plus this pack, so it builds whether or
// not the registry lists the pack yet.
const art = { ...builtin, props: { ...builtin.props, ...harborProps }, terrain: { ...builtin.terrain, ...harborTerrain } };

const LEGEND: Record<string, string> = {
  g: 'grass',
  m: 'meadow',
  '=': 'cobble',
  a: 'sand',
  w: 'wet-sand',
  '~': 'sea',
  P: 'plank',
};

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  mmgggggggggggggggggggggggggmmm
  mggggggggggggggggggggggggggggm
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  ggggggggggggggggggggggggaaaaaa
  =====================aaaaaaaaa
  =========P=========aaaaaaaaaaa
  ====~~~~~P~~~~~~~~~waaaaaaaaaa
  ====~~~~~P~~~~~~~~wwaaaaaaaaaa
  ====~~~~~P~~~~~~~~waaaaaaaaaaa
  ====~~~~~P~~~~~~~wwaaaaaaaaaaa
  ~~~~~~~~~P~~~~~~~waaaaaaaaaaaa
  ~~~~~~~~PPP~~~~~~wwaaaaaaaaaaa
  ~~~~~~~~~~~~~~~~~~wwaaaaaaaaaa
  ~~~~~~~~~~~~~~~~~~~wwwaaaaaaaa
  ~~~~~~~~~~~~~~~~~~~~~wwwaaaaaa
`;

const PROPS: PropSpec[] = [
  // the row of buildings behind the quay
  { kind: 'cafe', at: [4, 5] },
  { kind: 'cottage-blue', at: [11, 5] },
  { kind: 'shed', at: [20, 5] },
  { kind: 'tree', at: [26, 3] },
  { kind: 'bush', at: [17, 4] },
  // the mole and its lighthouse
  { kind: 'lighthouse', at: [0, 10] },
    { kind: 'lobster-pot', at: [0, 11] },
  { kind: 'lobster-pot', at: [4, 7] },
  { kind: 'net-rack', at: [7, 7] },
  // the quay
  { kind: 'lamp', at: [3, 6] },
  { kind: 'bollard', at: [11, 7] },
  { kind: 'life-ring', at: [10, 6] },
  { kind: 'bollard', at: [15, 7] },
  { kind: 'fish-stall', at: [15, 6] },
  { kind: 'fish-crate', at: [18, 6] },
  { kind: 'fish-crate', at: [14, 6] },
  { kind: 'barrel', at: [18, 7] },
  { kind: 'lamp', at: [19, 6] },
  // the pier and what floats
  { kind: 'pier-post', at: [8, 9] },
  { kind: 'pier-post', at: [8, 11] },
  { kind: 'gull-post', at: [11, 13] },
  { kind: 'gull-post', at: [7, 13] },
  { kind: 'harbor-flag', at: [8, 13] },
  { kind: 'rowboat', at: [10, 11] },
  { kind: 'fishing-boat', at: [12, 9] },
  { kind: 'sailboat', at: [13, 13] },
  { kind: 'sailboat-red', at: [3, 15] },
  { kind: 'buoy', at: [6, 10] },
  { kind: 'buoy-yellow', at: [16, 15] },
  // the beach
  { kind: 'rowboat-beached', at: [22, 7] },
  { kind: 'beach-umbrella', at: [21, 10] },
  { kind: 'deck-chair', at: [23, 10] },
  { kind: 'beach-umbrella-blue', at: [26, 9] },
  { kind: 'deck-chair', at: [27, 9] },
  { kind: 'beach-towel', at: [24, 13] },
  { kind: 'beach-umbrella-yellow', at: [23, 13] },
  { kind: 'beach-umbrella-teal', at: [27, 15] },
  { kind: 'sandcastle', at: [21, 14] },
  { kind: 'seashells', at: [20, 12] },
  { kind: 'seashells', at: [25, 16] },
  { kind: 'starfish', at: [22, 16] },
  { kind: 'starfish', at: [28, 11] },
];

/** Gull Harbor, the harbor pack's town. `describeTown(gullHarbor)` prints its map and places. */
export const gullHarbor: Town = defineTown(
  {
    name: 'Gull Harbor',
    terrain: TERRAIN,
    legend: LEGEND,
    props: PROPS,
    places: {
      quay: [5, 7],
      mole: [3, 9],
      pier: [9, 10],
      'pier-head': [9, 13],
      slipway: [20, 8],
      beach: [24, 11],
      shore: [20, 13],
    },
  },
  art,
);
