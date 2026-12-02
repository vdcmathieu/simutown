/**
 * What the fair's stalls sell, as small pieces that stand on a counter: bunches of
 * flowers in buckets, cheeses, cloth, toys. Each piece carries its own ink outline.
 */
import { type Sprite, sprite } from '../../core/sprite';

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

// A bolt of cloth on end: B base, S shade, with the pale end of the roll on top.
const boltArt = `
  .0000.
  0cccc0
  0BccS0
  0BBBS0
  0BBBS0
  0BBBS0
  0BBBS0
  0BBBS0
  0BBBS0
  0BBBS0
  .0000.
`;
const bolt = (B: string, S: string): Sprite => sprite(boltArt.replace(/B/g, B).replace(/S/g, S));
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

/** Three bolts on end, a folded pile, two more bolts. */
export const clothGoods: Sprite[] = [bolt('7', '6'), bolt('*', '+'), folded, bolt('y', 'x'), bolt('q', 'p')];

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
