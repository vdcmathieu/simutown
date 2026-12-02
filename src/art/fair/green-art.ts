/**
 * The middle of the green: a bandstand under a teal roof, and a maypole with its ribbons
 * pulled out to both sides.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { bar, bars, canvas, inked, paste, post } from './kit';

/** The bandstand's height: a 48 x 68 box, shared by the pavilion and its floor. */
const BAND_H = 68;

/**
 * The bandstand, 48 x 68: an open pavilion. A teal cone roof on four white posts (the two
 * corners and two that flank the steps), a waist-high railing of two rails from each corner
 * to the steps, and the deck's front with two steps up the middle.
 *
 * Between the railing and the roof the sprite is empty: that is where the players stand, on
 * `bandstandFloor`, which lies on the ground under them. Their feet are 20 px above the
 * base line, eleven rows behind the deck's front edge.
 */
export function bandstand(): Sprite {
  const H = BAND_H;
  let s = canvas(48, H);
  // the roof: a low cone in teal, its right third in shade, over a white valance
  for (let r = 5; r < 20; r++) {
    const hw = 5 + Math.round(((r - 5) * 18) / 14);
    for (let x = 24 - hw; x < 24 + hw; x++) {
      const t = (x - (24 - hw)) / (2 * hw);
      s = bar(s, x, r, 1, 1, t > 0.68 || r === 19 ? '6' : '7');
    }
  }
  s = bars(s, 1, 20, 46, '554');
  for (let x = 1; x < 42; x += 6) s = bar(s, x + 1, 23, 4, 1, '4');
  s = paste(s, sprite(`
    .rq.
    rqqp
    .qp.
  `), 22, 2);
  // the railing: two rails and a baluster from each corner to the steps
  for (const x of [3, 34]) {
    s = bars(s, x, H - 19, 11, '54');
    s = bars(s, x, H - 14, 11, '54');
    s = post(s, x + 5, H - 17, 3, '54');
    s = post(s, x + 5, H - 12, 3, '54');
  }
  // four posts from the deck to the roof, the middle bay a person wide
  for (const x of [1, 14, 32, 45]) s = post(s, x, 23, H - 32, '54');
  // the deck's front: a lit lip, then a plank face
  s = bar(s, 1, H - 9, 46, 1, 'c');
  s = bar(s, 1, H - 8, 46, 6, 'v');
  s = bar(s, 1, H - 2, 46, 1, 'u');
  for (let x = 8; x < 46; x += 8) s = bar(s, x, H - 7, 1, 5, 'u');
  // two steps up the middle
  s = bar(s, 17, H - 8, 14, 2, 'c');
  s = bar(s, 17, H - 6, 14, 1, 'u');
  s = bar(s, 15, H - 5, 18, 2, 'c');
  s = bar(s, 15, H - 3, 18, 2, 'u');
  return inked(s);
}

/**
 * The bandstand's floor, drawn on the ground under the players: boards 22 rows deep and the
 * back railing behind them. Flat, so no ink: the rails end in their own grey.
 */
export function bandstandFloor(): Sprite {
  const H = BAND_H;
  let s = canvas(48, H);
  for (const y of [H - 41, H - 36]) s = bars(s, 1, y, 46, '543');
  for (const x of [1, 12, 23, 34, 45]) s = post(s, x, H - 41, 10, '54');
  s = bar(s, 1, H - 31, 46, 22, 'w');
  for (let y = H - 31; y < H - 9; y += 5) s = bar(s, 1, y, 46, 1, 'v');
  return s;
}

/** The maypole, 48 x 60: a wreath on a white pole and four ribbons drawn out to the sides. */
export function maypole(): Sprite {
  let s = canvas(48, 60);
  // ribbons from under the wreath to the ground: [end x, end row, base, shade]. Each is an
  // unbroken band three pixels wide, two of its colour and its shade on the side of the pole.
  const ribbons: [number, number, string, string][] = [[2, 48, 'y', 'x'], [45, 48, '*', '+'], [11, 54, 'q', 'p'], [36, 54, '9', '8']];
  for (const [ex, ey, base, shade] of ribbons) {
    const side = Math.sign(ex - 23);
    let last = 23;
    for (let y = 9; y <= ey; y++) {
      // a slight sag: the ribbon leaves the pole steeply and flattens towards the hand
      const t = (y - 9) / (ey - 9);
      const x = Math.round(23 + (ex - 23) * (0.7 * t + 0.3 * t * t));
      const from = Math.min(last, x);
      const to = Math.max(last, x);
      s = bar(s, from - 1, y, to - from + 3, 1, base);
      s = bar(s, side < 0 ? to + 1 : from - 1, y, 1, 1, shade);
      last = x;
    }
  }
  s = post(s, 22, 6, 53, '5554');
  s = bar(s, 21, 57, 6, 2, '3');
  s = paste(s, sprite(`
    ...rq....
    ..rqqp...
    ...qp....
    .hh*hhqh.
    h*hhhh*hg
    hhqhh*hhg
    .gghgggg.
  `), 19, 1);
  return inked(s);
}

