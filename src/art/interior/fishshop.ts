// Shops: the fishmonger's counter with its bed of ice, buckets of cut flowers for a
// florist, and bolts of cloth for a draper.
import type { PropDef } from '../../core/types';
import { Canvas, outlined } from './draw';
import { counterPlaces } from './shops';

// A fish, head to the left: silver, an ink eye, a forked tail.
const fish = `
  ..44444...2
  .4133333.22
  33333333222
  .2333332.22
  ..22222...2
`;
/** The same fish in another colour: `light`, `base` and `shade` letters. */
const fishIn = (light: string, base: string, shade: string) => fish.replace(/4/g, light).replace(/3/g, base).replace(/2/g, shade);

// The fish counter, three tiles long: a bed of ice with the catch laid out on it and a
// brass scale, over a zinc front with a blue band, so it stands out on a pale floor.
function fishCounterArt(): string {
  const c = new Canvas(48, 29);
  c.rect(1, 10, 46, 5, 'f').rect(46, 10, 1, 5, '9');
  for (const [x, y] of [[3, 13], [14, 10], [20, 13], [25, 11], [31, 13], [43, 12], [9, 11]] as const) c.px(x, y, '5').px(x + 1, y, '5');
  c.rect(1, 15, 46, 1, '4').rect(1, 16, 46, 1, '3');
  c.rect(2, 17, 44, 9, '4').rect(45, 17, 1, 9, '3');
  for (const x of [4, 19, 34]) c.rect(x, 18, 11, 7, '3').rect(x + 1, 19, 10, 6, '5').rect(x + 1, 19, 10, 5, '4');
  c.rect(2, 21, 44, 2, '9').rect(45, 21, 1, 2, '8');
  c.rect(2, 26, 44, 1, '5').rect(2, 27, 44, 1, '3');
  // the catch, laid out apart so each fish reads: silver, pink, silver, and a lemon
  c.stamp(fish, 3, 9).stamp(fishIn('*', '*', '+'), 15, 10).stamp(fish, 26, 9);
  c.stamp(`
    .qq.
    qrqp
    .pp.
  `, 15, 7);
  // the scale: a brass beam with two pans on a foot
  c.stamp(`
    ....q....
    qqqqqqqqp
    q...q...p
    qqq.q.ppp
    .q..q..p.
    ...qqp...
    ..qqqpp..
  `, 38, 6);
  return c.text();
}

/** A tin bucket, 8 wide: a pale rim, a body that narrows a little, a shaded side. */
const bucket = `
  55555554
  44444443
  44444443
  44444433
  .444443.
  .444433.
  .333332.
`;
/** A bunch of flowers for a bucket: leaves, then blooms of one colour, `a` light and `b` shade. */
const bunch = (a: string, b: string) => `
  ..${a}${a}...${a}..
  .${a}${a}${b}h.${a}${a}${b}
  ..${b}hh${a}${a}h.
  .hh${a}${a}${b}hhh
  ..hh${b}hhg.
  ...hghg..
`;

// Three buckets of cut flowers: red, yellow and blue. The two at the sides stand on the
// base line, the middle one a step behind them.
function flowerBucketsArt(): string {
  const c = new Canvas(32, 21);
  [[2, 'y', 'x'], [12, 'q', 'p'], [22, '9', '8']].forEach(([x, a, b], i) => {
    const bx = x as number;
    const y = i === 1 ? 5 : 7;
    c.stamp(bunch(a as string, b as string), bx - 1, y);
    c.stamp(bucket, bx, y + 6);
  });
  return c.text();
}

/**
 * A bolt of cloth lying on its side, 5 rows thick and `len` long: its round end turned to
 * the viewer at the left, with the pale core it is wound on, then the cloth itself with a
 * lit top row and a shaded underside. `l`, `b` and `s` are its light, base and shade letters.
 */
const bolt = (len: number, l: string, b: string, s: string): string =>
  [`.${l.repeat(3)}${s}${l.repeat(len - 5)}`, `${l.repeat(5)}${s}${b.repeat(len - 6)}`, `${l.repeat(2)}c${l.repeat(2)}${s}${b.repeat(len - 6)}`, `${l.repeat(5)}${s}${b.repeat(len - 6)}`, `.${l.repeat(3)}${s.repeat(len - 4)}`].join('\n');

// Bolts of cloth on a low crate, lying on their sides in a pile of three and two: teal,
// rose and blue under plum and yellow, a loose end of the rose hanging over the front.
function clothRollsArt(): string {
  const c = new Canvas(32, 22);
  c.box(1, 11, 30, 2, 8, ['w', 'v', 'u']);
  c.rect(1, 15, 29, 1, 'u').rect(10, 13, 1, 2, 'u').rect(21, 16, 1, 3, 'u');
  c.stamp(bolt(10, '7', '7', '6'), 1, 7).stamp(bolt(10, '*', '*', '+'), 11, 7).stamp(bolt(10, 'f', '9', '8'), 21, 7);
  c.stamp(bolt(11, 'e', 'e', 'd'), 5, 2).stamp(bolt(11, 'q', 'q', 'p'), 16, 2);
  // a loose end of the rose cloth hangs over the front of the crate
  c.rect(15, 12, 5, 5, '*').rect(19, 12, 1, 5, '+').rect(15, 16, 5, 1, '+');
  return c.text();
}

/** The fishmonger, the florist and the draper. */
export const marketProps: Record<string, PropDef> = {
  'fish-counter': { id: 'fish-counter', sprite: outlined(fishCounterArt()), footprint: { w: 3, h: 1 }, places: counterPlaces },
  'flower-buckets': { id: 'flower-buckets', sprite: outlined(flowerBucketsArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  'cloth-rolls': { id: 'cloth-rolls', sprite: outlined(clothRollsArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
};
