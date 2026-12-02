// Shops: the fishmonger's counter with its bed of ice, buckets of cut flowers for a
// florist, and rolls of cloth for a draper.
import type { PropDef } from '../../core/types';
import { Canvas, outlined } from './draw';
import { counterPlaces } from './shops';

// A fish, head to the left: silver, an ink eye, a forked tail.
const fish = `
  .4444..2.
  414444322
  344443322
  .3333..2.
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
  // the catch: silver fish on the left, two pink ones, a lemon; the middle stays low
  c.stamp(fish, 3, 8).stamp(fish, 6, 11);
  c.stamp(fishIn('*', '*', '+'), 17, 10).stamp(fishIn('*', '*', '+'), 23, 11);
  c.stamp(`
    .qq.
    qrqp
    .pp.
  `, 13, 7);
  // the scale: a brass beam with two pans on a foot
  c.stamp(`
    ....q....
    qqqqqqqqp
    q...q...p
    qqq.q.ppp
    .q..q..p.
    ...qqp...
    ..qqqpp..
  `, 35, 6);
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

// Three buckets of cut flowers: red, yellow and blue.
function flowerBucketsArt(): string {
  const c = new Canvas(32, 21);
  [[2, 'y', 'x'], [12, 'q', 'p'], [22, '9', '8']].forEach(([x, a, b], i) => {
    const bx = x as number;
    const y = i === 1 ? 1 : 3;
    c.stamp(bunch(a as string, b as string), bx - 1, y);
    c.stamp(bucket, bx, y + 6);
  });
  return c.text();
}

// Rolls of cloth standing in a low crate: five bolts of different heights and colours,
// each with its pale cardboard core showing on top.
function clothRollsArt(): string {
  const c = new Canvas(32, 28);
  const rolls: [x: number, top: number, base: string, shade: string][] = [[3, 4, '7', '6'], [9, 1, '*', '+'], [15, 5, 'e', 'd'], [21, 2, 'q', 'p'], [26, 6, '9', '8']];
  for (const [x, top, base, shade] of rolls) {
    c.rect(x, top + 1, 5, 20 - top, base).rect(x + 4, top + 1, 1, 20 - top, shade).rect(x + 1, top, 3, 1, base);
    c.rect(x, top + 3, 5, 1, shade).px(x + 2, top + 1, 'c').px(x + 2, top + 2, 'b');
  }
  c.box(1, 17, 30, 2, 8, ['w', 'v', 'u']);
  c.rect(1, 21, 29, 1, 'u').rect(10, 19, 1, 2, 'u').rect(21, 22, 1, 3, 'u');
  return c.text();
}

/** The fishmonger, the florist and the draper. */
export const marketProps: Record<string, PropDef> = {
  'fish-counter': { id: 'fish-counter', sprite: outlined(fishCounterArt()), footprint: { w: 3, h: 1 }, places: counterPlaces },
  'flower-buckets': { id: 'flower-buckets', sprite: outlined(flowerBucketsArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  'cloth-rolls': { id: 'cloth-rolls', sprite: outlined(clothRollsArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
};
