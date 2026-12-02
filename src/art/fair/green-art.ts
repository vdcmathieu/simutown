/**
 * The middle of the green: a bandstand under a teal roof, a maypole with its ribbons
 * pulled out to both sides, and a stone statue on a plinth.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { bar, bars, canvas, grid, inked, paste, post } from './kit';

/**
 * The bandstand, 48 x 66. The deck's top plane ends 19 px above the base line, so people
 * on the row behind it stand on the back of the deck, under the roof (like a stall's vendor).
 */
export function bandstand(): Sprite {
  const H = 66;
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
  // two white posts at the very corners of the deck, clear of whoever stands on it
  for (const x of [1, 45]) s = post(s, x, 23, 24, '54');
  // the deck: a pale top plane, then a plank face with a lit lip
  s = bar(s, 1, H - 20, 46, 9, 'w');
  s = bar(s, 1, H - 11, 46, 1, 'c');
  s = bar(s, 1, H - 10, 46, 8, 'v');
  s = bar(s, 1, H - 2, 46, 1, 'u');
  for (let x = 8; x < 46; x += 8) s = bar(s, x, H - 9, 1, 7, 'u');
  // two steps up the middle of the front
  s = bar(s, 17, H - 8, 14, 2, 'c');
  s = bar(s, 17, H - 6, 14, 1, 'u');
  s = bar(s, 15, H - 5, 18, 2, 'c');
  s = bar(s, 15, H - 3, 18, 2, 'u');
  return inked(s);
}

/** The maypole, 48 x 60: a wreath on a white pole and four ribbons drawn out to the sides. */
export function maypole(): Sprite {
  let s = canvas(48, 60);
  // ribbons from under the wreath to the ground: [end x, end row, base, shade]
  const ribbons: [number, number, string, string][] = [[2, 48, 'y', 'x'], [11, 54, 'q', 'p'], [36, 54, '9', '8'], [45, 48, '*', '+']];
  for (const [ex, ey, base, shade] of ribbons) {
    const steps = Math.abs(ex - 23);
    for (let i = 0; i <= steps; i++) {
      const x = 23 + Math.sign(ex - 23) * i;
      const y = 9 + Math.round(((ey - 9) * i * i) / (steps * steps) * 0.45 + ((ey - 9) * i) / steps * 0.55);
      s = bar(s, x, y, 1, 3, base);
      s = bar(s, x, y + 3, 1, 1, shade);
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

/** A stone townsperson, two heads tall like the living ones, on a plinth with a brass plate. 16 x 36. */
export const statue: Sprite = grid(`
  ................
  .....000000.....
  ....04444430....
  ...0444444320...
  ..044444443320..
  ..044444443320..
  ..044244442320..
  ..044244442320..
  ..044444443320..
  ...0444443320...
  ....00000000....
  ...0444433220...
  ..044444333220..
  ..040444332020..
  ..040444332020..
  ..000444332000..
  ....04403320....
  ....04403320....
  ....04403320....
  ..000000000000..
  .05555555555540.
  0555555555555440
  0444444444443330
  0000000000000000
  .04444444443320.
  .044qqqqqq43320.
  .044qppppp43320.
  .04444444443320.
  .04444444443320.
  .04444444443320.
  .04444444443320.
  0444444444443320
  0333333333333220
  .00000000000000.
`);
