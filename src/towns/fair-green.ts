/**
 * Fair Green: the park on a fair day, one screen of 30 x 17 tiles.
 *
 * A paved street (rows 5-6) runs east to west under the blue cottage and the cafe. East of
 * the cafe it widens into the market: four stalls in a row (flowers, cheese, cloth, toys),
 * their vendors on the row behind them and their customers on the street.
 *
 * South of the street lies the green. On the west side is the playground, under a run of
 * bunting: a swing set and a slide, a seesaw and a sandpit, a kite flown from the grass
 * (`kite.flyer`), and two picnic blankets by the meadow. A footpath wanders south from the
 * street between the playground and the lawn. The mown lawn (columns 11-27, rows 7-15) is
 * cut straight against the street's cobbles and against the footpath. It holds the
 * bandstand (its floor and the pavilion over it, players on `bandstand.stage`) between two
 * short strings of paper lanterns, the carousel, the maypole, two more blankets and a
 * picnic table. Three painted benches face the lawn from the street side, and a food cart
 * stands at the east end.
 *
 * Both buildings face south: a door place is on the street, one tile below the door.
 * `describeTown(fairGreen)` prints the map with every place name.
 */
import { art } from '../art';
import { fairProps, fairTerrain } from '../art/fair';
import type { ArtRegistry, Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

// The fair's art is passed in, so the town builds whether or not the registry lists the pack yet.
const withFair: ArtRegistry = { ...art, props: { ...art.props, ...fairProps }, terrain: { ...art.terrain, ...fairTerrain } };

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  ggggggggggggg=================
  ggggggggggggg=================
  ==============================
  ==============================
  ggggggggggdLLLLLLLLLLLLLLLLLgg
  ggggggggggdLLLLLLLLLLLLLLLLLgg
  ggggggggggdLLLLLLLLLLLLLLLLLgg
  gggggggggddLLLLLLLLLLLLLLLLLgg
  gggggggggdgLLLLLLLLLLLLLLLLLgg
  gggggggggdgLLLLLLLLLLLLLLLLLgg
  gggggggggddLLLLLLLLLLLLLLLLLgg
  mgggggggggdLLLLLLLLLLLLLLLLLgg
  mmggggggggdLLLLLLLLLLLLLLLLLgm
  mmmgggggggdggggggggggggggggmmm
`;

/** `kind` on every tile of a list. */
function each(kind: string, tiles: [number, number][]): PropSpec[] {
  return tiles.map((at) => ({ kind, at }));
}

/** A run of string from x0 to x1 on row y: a pole, two-tile spans of `kind`, a pole. */
function festoon(kind: string, x0: number, x1: number, y: number): PropSpec[] {
  const out: PropSpec[] = [{ kind: 'bunting-pole-left', at: [x0, y] }];
  for (let x = x0 + 1; x < x1; x += 2) out.push({ kind, at: [x, y] });
  out.push({ kind: 'bunting-pole-right', at: [x1, y] });
  return out;
}

const street: PropSpec[] = [
  { kind: 'cottage-blue', at: [0, 4], id: 'cottage' },
  { kind: 'cafe', at: [5, 4], id: 'cafe' },
  { kind: 'stall-flowers', at: [14, 4], id: 'market.flowers' },
  { kind: 'stall-cheese', at: [18, 4], id: 'market.cheese' },
  { kind: 'stall-cloth', at: [22, 4], id: 'market.cloth' },
  { kind: 'stall-toys', at: [26, 4], id: 'market.toys' },
  { kind: 'lamp', at: [4, 4], id: 'lamp.cottage' },
  { kind: 'lamp', at: [12, 4], id: 'lamp.market' },
  { kind: 'balloons', at: [13, 3], id: 'market.balloons' },
  { kind: 'crate', at: [17, 3] },
  { kind: 'barrel', at: [25, 3] },
  // trees behind the roofs and the awnings
  ...each('pine', [[4, 2], [12, 1], [20, 1], [29, 2]]),
  ...each('tree', [[16, 1], [24, 1]]),
  { kind: 'oak', at: [11, 2] },
  { kind: 'bush', at: [28, 1] },
  { kind: 'flowers-yellow', at: [22, 2] },
];

const playground: PropSpec[] = [
  ...festoon('bunting', 0, 9, 7),
  { kind: 'swing-set', at: [1, 9], id: 'swings' },
  { kind: 'slide', at: [5, 9], id: 'slide' },
  { kind: 'seesaw', at: [1, 12], id: 'seesaw' },
  { kind: 'sandpit', at: [6, 13], id: 'sandpit' },
  { kind: 'picnic-blanket-pink', at: [1, 15], id: 'blanket.pink' },
  { kind: 'picnic-blanket-yellow', at: [5, 16], id: 'blanket.yellow' },
  { kind: 'kite', at: [3, 14], id: 'kite' },
  { kind: 'balloons', at: [11, 7], id: 'gate.balloons' },
  { kind: 'flowers-pink', at: [8, 11] },
  { kind: 'flowers-white', at: [0, 11] },
  { kind: 'grass-tuft', at: [4, 14] },
];

const lawn: PropSpec[] = [
  { kind: 'bench-red', at: [12, 7], id: 'bench.red' },
  { kind: 'bench-white', at: [20, 7], id: 'bench.white' },
  { kind: 'bench-teal', at: [24, 7], id: 'bench.teal' },
  { kind: 'lamp', at: [15, 7], id: 'lamp.green' },
  { kind: 'lamp', at: [26, 7], id: 'lamp.cart' },
  { kind: 'bandstand-floor', at: [16, 10] },
  { kind: 'bandstand', at: [16, 10], id: 'bandstand' },
  ...festoon('lantern-string', 12, 15, 10),
  ...festoon('lantern-string', 19, 22, 10),
  { kind: 'carousel', at: [24, 12], id: 'carousel' },
  { kind: 'maypole', at: [19, 14], id: 'maypole' },
  { kind: 'picnic-blanket', at: [13, 13], id: 'blanket.red' },
  { kind: 'picnic-blanket-blue', at: [15, 15], id: 'blanket.blue' },
  { kind: 'picnic-table', at: [24, 15], id: 'picnic-table' },
  { kind: 'food-cart', at: [28, 9], id: 'food-cart' },
  { kind: 'flowers', at: [29, 13] },
  { kind: 'flowers-blue', at: [28, 14] },
  { kind: 'tree', at: [28, 16] },
];

/** The park on a fair day: a playground, a market row and a bandstand on a green. */
export const fairGreen: Town = defineTown(
  {
    name: 'Fair Green',
    terrain: TERRAIN,
    legend: { g: 'grass', m: 'meadow', '=': 'cobble', d: 'dirt', L: 'lawn-striped' },
    props: [...street, ...playground, ...lawn],
    places: {
      'street.west': [0, 5],
      'street.east': [29, 5],
      market: [21, 5],
      playground: [4, 11],
      green: [17, 12],
      picnic: [17, 14],
      'path.north': [10, 7],
      'path.south': [10, 16],
    },
  },
  withFair,
);
