import { sprite } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import { ground } from '../terrain/ground';

// The two grounds of a formal garden. No ink: a ground's darkest mark is the dark end of
// its own ramp. Across the variants of one ground no two marks share a row and a column.

// ---------------------------------------------------------------------------------------
// Garden gravel: raked, pale and warm. Flat cream.2 with a few small stones, each a
// cream.1 top on a cream.0 foot, and loose grit between them.
// ---------------------------------------------------------------------------------------

const stone = sprite(`
  bb
  aa
`);
const grit = sprite('b');
const grit2 = sprite('bb');
const chip = sprite('a');

export const gravelTiles: Sprite[] = [
  ground('cream.2', [grit2, 2, 3], [stone, 10, 1], [chip, 6, 9], [grit, 13, 12]),
  ground('cream.2', [stone, 4, 5], [grit2, 11, 7], [grit, 1, 11], [chip, 8, 14]),
  ground('cream.2', [grit, 7, 2], [chip, 0, 6], [stone, 12, 9], [grit2, 4, 13]),
  ground('cream.2', [grit2, 8, 4], [grit, 3, 8], [stone, 6, 11], [chip, 14, 0]),
  ground('cream.2', [chip, 5, 0], [grit, 15, 4], [grit2, 0, 10], [grit, 9, 15]),
];

// ---------------------------------------------------------------------------------------
// Petal lawn: the lawn under a blossom tree. The grass base, so it fades into `grass`
// without an edge, with four or five fallen petals a tile in pink and white.
// ---------------------------------------------------------------------------------------

const petal = sprite('*');
const petalWide = sprite('**');
const petalWhite = sprite('5');
const petalPair = sprite(`
  *.
  .*
`);
const petalDeep = sprite('+');

export const petalLawnTiles: Sprite[] = [
  ground('moss.2', [petalWide, 3, 2], [petal, 9, 5], [petalWhite, 12, 10], [petal, 5, 12]),
  ground('moss.2', [petal, 1, 6], [petalPair, 7, 8], [petalWhite, 13, 3], [petalWide, 10, 13]),
  ground('moss.2', [petalWhite, 4, 4], [petal, 11, 1], [petalWide, 6, 10], [petalDeep, 14, 14]),
  ground('moss.2', [petalPair, 2, 9], [petal, 8, 0], [petalDeep, 13, 7], [petalWhite, 7, 15]),
  ground('moss.2', [petalWide, 11, 5], [petalWhite, 2, 1], [petal, 4, 7], [petal, 9, 11]),
  ground('moss.2', [petal, 6, 3], [petal, 0, 14], [petalWhite, 10, 8], [petalPair, 13, 11]),
];
