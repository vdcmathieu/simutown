/**
 * Frost Hollow: a snowy village green with a frozen pond, 30 x 17 tiles, one screen.
 *
 * Three buildings stand along the north side and face south: a blue cottage, the cafe on
 * a swept strip of paving, and a brick house. A trodden path runs past their doors from
 * the west edge to the east edge, and a branch leaves it beside the cafe, goes down the
 * west bank of the pond and out at the south edge. The pond is frozen: people walk on it,
 * and a hole is cut in the ice near its east bank. West of the path is the play corner
 * with the snowmen and the sleds; south-east of the pond are the brazier, a bench and the
 * decorated fir, with the woodshed and its fence in the corner.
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
  g: 'grass',
};

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  ..............................
  ..............................
  ..............................
  ..............................
  ..............................
  .......=======................
  ppppppp=======pppppppppppppppp
  .........p....................
  .........p.....iiiii..........
  .........pp...iiiiiii.........
  ..........p..iiiiiiiii........
  ..........p..iiiiiiiii........
  ..........p...iiiiiiii........
  .........pp....iiiiii.........
  .........p....................
  gg.......p....................
  ggg......p....................
`;

const buildings: PropSpec[] = [
  { kind: 'cottage-blue', at: [1, 4], id: 'cottage' },
  { kind: 'cafe', at: [8, 4], id: 'cafe' },
  { kind: 'house-brick', at: [22, 4], id: 'brick-house' },
];

/** Frost Hollow, a snowy village green with a frozen pond. */
export const frostHollow: Town = defineTown(
  {
    name: 'Frost Hollow',
    terrain: TERRAIN,
    legend: LEGEND,
    props: [...buildings],
    places: {
      green: [6, 10],
      'path.west': [0, 6],
      'path.east': [29, 6],
      'path.south': [9, 16],
      'pond.west': [11, 11],
      'pond.middle': [17, 10],
      'pond.south': [17, 14],
    },
  },
  withWinter,
);
