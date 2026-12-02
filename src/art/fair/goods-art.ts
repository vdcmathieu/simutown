/**
 * What the fair's stalls sell, as small pieces that stand on a counter: bunches of
 * flowers in buckets, cheeses, cloth, toys. Each piece carries its own ink outline.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { canvas, paste } from './kit';

// A bunch of flowers in a tin bucket: F the blossom, L its light.
const bunchArt = `
  ..0000..
  .0FLhF0.
  0FhFFLF0
  0LFFhFh0
  .0hFhh0.
  .0h0hg0.
  .044330.
  .043320.
  .043320.
  ..0000..
`;
const bunch = (F: string, L: string): Sprite => sprite(bunchArt.replace(/F/g, F).replace(/L/g, L));

/** Four buckets: poppies, buttercups, pinks and violets. */
export const flowerGoods: Sprite[] = [bunch('y', 'z'), bunch('q', 'r'), bunch('*', '5'), bunch('e', '*')];

const wheel = sprite(`
  ..000000..
  .0rrrrrr0.
  0rrrrrrrr0
  0qqqqqqqp0
  0qqoqqqqp0
  0qqqqqoqp0
  .00000000.
`);
const wedge = sprite(`
  .....00.
  ...00rq0
  .00rrqq0
  0rrrqoq0
  0qqqqqp0
  0qoqqqp0
  .000000.
`);
const waxed = sprite(`
  ..000..
  .0zzy0.
  .0yyx0.
  0000000
  0zzzyy0
  0yyyyx0
  0yyyxx0
  .00000.
`);
const fresh = sprite(`
  .00000.
  0555540
  0cccc40
  0cccc40
  .00000.
`);

/** A wheel, a wedge with holes, two rounds in red wax and a white cheese. */
export const cheeseGoods: Sprite[] = [wheel, wedge, waxed, fresh];

// A bolt of cloth lying on its side: the pale end of the roll, a ring around its hollow
// core, then the cloth in B with its shaded underside S.
const rollArt = `
  .000000000.
  0ccBBBBBBB0
  0c4cBBBBBB0
  0c4cBBBBBB0
  0ccSSSSSSS0
  .000000000.
`;
const roll = (B: string, S: string): Sprite => sprite(rollArt.replace(/B/g, B).replace(/S/g, S));

/** Three rolls stacked as a pyramid, 21 x 11: teal and pink below, red on top. */
const rolls: Sprite = paste(paste(paste(canvas(21, 11), roll('7', '6'), 0, 5), roll('*', '+'), 10, 5), roll('y', 'x'), 5, 0);

const folded = sprite(`
  .00000000.
  0zzzzzzzy0
  0yyyyyyyx0
  0rrrrrrrq0
  0qqqqqqqp0
  0fffffff90
  0999999980
  .00000000.
`);

/** A pyramid of rolled bolts and a folded pile. */
export const clothGoods: Sprite[] = [rolls, folded];

/**
 * A length of yellow cloth with a red stripe, 10 x 13, drawn from the bottom of the folded
 * pile: it lies on the counter's top plane and hangs 8 rows down its front, the hem cut on
 * a slant.
 */
export const clothDrape: Sprite = sprite(`
  .00000000.
  0rrrryrrq0
  0rrrryrrq0
  0rrrryrrq0
  0qqqqyqqp0
  0qqqqyqqp0
  0qqqqyqqp0
  0qqqqyqqp0
  0qqqqyqqp0
  0qqqqyqqp0
  0qqqqyqp0.
  0qqqqyp0..
  .000000...
`);

const bear = sprite(`
  .00..00.
  0wv00wv0
  0wwwwwv0
  0w0ww0v0
  0wwccwv0
  .0wwwv0.
  0wwwwwv0
  0wwwwvv0
  .000000.
`);
const ball = sprite(`
  ..0000..
  .0y5990.
  0yy59990
  0yy59980
  0yy59980
  .0y5980.
  ..0000..
`);
const blocks = sprite(`
  ...0000...
  ..0rqqp0..
  ..0qqqp0..
  .00000000.
  0zyyx0f980
  0yyyx09980
  0yyxx09880
  .00000000.
`);
const boat = sprite(`
  ....00...
  ...050...
  ..0550...
  .05550...
  .00000...
  000000000
  0zyyyyyx0
  .0yyyyx0.
  ..00000..
`);

/** A bear, a beach ball, building blocks and a toy boat. */
export const toyGoods: Sprite[] = [bear, ball, blocks, boat];
