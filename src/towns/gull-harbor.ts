/**
 * Gull Harbor: a fishing harbour and its beach on one screen, 30 x 17 tiles.
 *
 * The quay (rows 6-7) runs along the top of the water, under a cafe, a blue cottage and the
 * net shed. Row 6 is kept clear as the street; the bollards, the anchor, the net rack and the catch stand
 * along the edge (row 7), and the fish stall is set back between the cottage and the shed. In the west a stone mole
 * (columns 0-4, rows 8-11) carries the lighthouse and, at its tip, the harbour flag. A plank pier leaves the quay at column 9
 * and ends in a small head (row 13), with a rowing boat moored on its east side; the fishing
 * boat lies against the quay wall and a sailing boat rides further out, between two buoys.
 * East of column 18 the quay gives way to the beach: dry sand, a strip of wet sand one tile
 * wide where the waves reach, curving in a shallow bay, umbrellas, deck chairs (two tiles wide
 * each) and a boat drawn up above the tide line.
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
  ggggggggggggggg=====ggggaaaaaa
  =====================aaaaaaaaa
  =========P========aaaaaaaaaaaa
  =====~~~~P~~~~~~~~waaaaaaaaaaa
  =====~~~~P~~~~~~~~waaaaaaaaaaa
  =====~~~~P~~~~~~~~waaaaaaaaaaa
  =====~~~~P~~~~~~~~waaaaaaaaaaa
  ~~~~~~~~~P~~~~~~~~wwaaaaaaaaaa
  ~~~~~~~~PPP~~~~~~~~waaaaaaaaaa
  ~~~~~~~~~~~~~~~~~~~waaaaaaaaaa
  ~~~~~~~~~~~~~~~~~~~wwaaaaaaaaa
  ~~~~~~~~~~~~~~~~~~~~waaaaaaaaa
`;

const PROPS: PropSpec[] = [
  // the row of buildings behind the quay
  { kind: 'cafe', at: [4, 5] },
  { kind: 'cottage-blue', at: [11, 5] },
  { kind: 'shed', at: [20, 5] },
  { kind: 'tree', at: [26, 3] },
  { kind: 'bush', at: [24, 4] },
  // the mole and its lighthouse
  { kind: 'lighthouse', at: [0, 10] },
  { kind: 'harbor-flag', at: [4, 11] },
  { kind: 'ship-anchor', at: [4, 7] },
  { kind: 'net-rack', at: [7, 7] },
  // the quay
  { kind: 'lamp', at: [3, 5] },
  { kind: 'bollard', at: [11, 7] },
  { kind: 'life-ring', at: [10, 5] },
  { kind: 'bollard', at: [15, 7] },
  { kind: 'fish-stall', at: [15, 5] },
  { kind: 'fish-crate', at: [18, 5] },
  { kind: 'fish-crate', at: [17, 7] },
  { kind: 'barrel', at: [16, 7] },
  { kind: 'lamp', at: [19, 5] },
  // the pier and what floats
  { kind: 'pier-post', at: [8, 9] },
  { kind: 'pier-post', at: [8, 11] },
  { kind: 'gull-post', at: [11, 13] },
  { kind: 'gull-post', at: [7, 13] },
  { kind: 'rowboat', at: [10, 11] },
  { kind: 'fishing-boat', at: [12, 9] },
  { kind: 'sailboat', at: [13, 13] },
  { kind: 'sailboat-red', at: [3, 15] },
  { kind: 'buoy', at: [6, 11] },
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
