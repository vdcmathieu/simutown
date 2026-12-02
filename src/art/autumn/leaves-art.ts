import { flipX, sprite, type Sprite } from '../../core/sprite';
import { ground } from '../terrain/ground';
import { compose } from './kit';

// Fallen leaves: the lawn strewn with them (a ground), flat patches in red and gold, a
// raked pile, acorns under the oak and a puddle after the rain. Grounds and flat patches
// carry no ink: their darkest line is the dark end of their own ramp.

// Three leaves, each in one ramp: an orange lozenge, a red one that leans and a gold one.
// Three or four pixels across, so they read as leaves and not as speckle.
const leafOrange = sprite(`
  pq..
  oppq
  ..op
`);
const leafRed = sprite(`
  .zy
  zyy
  yx.
`);
const leafGold = sprite(`
  qr.
  qqr
  .pq
`);

// The lawn in October: flat moss.2 with nought or one fallen leaf a tile, two on one tile
// in eight, three leaves to four tiles on average: a leaf is bigger and far brighter than
// a tuft of grass, so the lawn takes fewer of them. Eight variants; no two leaves share a
// row or a column, so a park shows no grid and stays calm under people.
export const leafLitterTiles: Sprite[] = [
  ground('moss.2', [leafOrange, 2, 3]),
  ground('moss.2'),
  ground('moss.2', [leafRed, 6, 1], [leafGold, 10, 9]),
  ground('moss.2', [leafGold, 12, 5]),
  ground('moss.2'),
  ground('moss.2', [leafRed, 4, 11]),
  ground('moss.2', [leafOrange, 8, 13]),
  ground('moss.2'),
];

// A raked pile of leaves: a flat mound with a sunlit rim along the upper left, shade along
// the right and the foot, three whole leaves lying on it, and three leaf tips of different
// sizes that break the outline: two on the crown, one on the right flank. The red and
// gold piles are this drawing recoloured.
export const leafPile = sprite(
  `
  .....0..........
  ....0q0.........
  ....0qq000000...
  ...0qqqqqqppp00.
  .00qqqqppqqppop0
  0qqqppppppqopp0.
  .0qpqqpppppppoo0
  0qpppqoppppppo0.
  0qppppppqqpppoo0
  0ppppppppqoppoo0
  0oooooooooooooo0
  .0oooooooooooo0.
  ..000000000000..
`,
  { anchor: [0, 13] },
);

// A scatter of red maple leaves on the ground: seven of the lawn's red leaves, some of
// them turned over.
const leafRedTurned = flipX(leafRed);
export const fallenLeavesRed = compose(
  16,
  16,
  [leafRed, 1, 1],
  [leafRedTurned, 8, 2],
  [leafRed, 12, 6],
  [leafRedTurned, 4, 6],
  [leafRed, 8, 10],
  [leafRedTurned, 1, 11],
  [leafRed, 12, 12],
);

// A looser drift of golden birch leaves, set lower in the tile.
const leafGoldTurned = flipX(leafGold);
export const fallenLeavesGold = compose(
  16,
  16,
  [leafGold, 5, 2],
  [leafGoldTurned, 11, 4],
  [leafGold, 1, 6],
  [leafGoldTurned, 7, 8],
  [leafGold, 12, 10],
  [leafGoldTurned, 3, 12],
);

// Acorns under the oak: three of them in their cups, and two brown oak leaves.
export const acorns = sprite(
  `
  ................
  ................
  ...u............
  ..uuuu....pp....
  ..wwvv...ppo....
  ..wwvv....o.....
  ...vv...........
  ...........u....
  ......u...uuuu..
  ..pp.uuuu.wwvv..
  .ppo.wwvv.wwvv..
  ..o..wwvv..vv...
  ......vv........
  ................
  ................
  ................
`,
  { anchor: [0, 16] },
);

// A puddle left by the rain, two tiles wide: the pond's water with the bank's shadow
// along the north and west and a line of light along the south and east.
export const rainPuddle = sprite(
  `
  ................................
  ................................
  .........88888888...............
  ......888899999998888...........
  ....8889999999999999988.........
  ...8999999f99999999999988.......
  ..899999999999999999999998......
  ..89999999999999fff9999999f.....
  ...999ff99999999999999999f......
  ....9999999999999999999ff.......
  ......ff9999999999999ff.........
  .........fffffffffff............
  ................................
  ................................
`,
  { anchor: [0, 14] },
);
