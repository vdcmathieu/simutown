/**
 * The market row: the built-in stall under new awnings with new goods on the counter, and
 * a food cart under a parasol.
 */
import type { Slot } from '../../core/palette';
import { recolor, type Sprite, sprite } from '../../core/sprite';
import { stallArt } from '../street/props-art';
import { bar, bars, canvas, cut, inked, paste, post } from './kit';

/**
 * A market stall, 48 x 56: the street stall's frame and counter with its awning stripes
 * repainted (`base` over `shade`) and `goods` set out along the counter, left to right.
 */
export function stall(base: Slot, shade: Slot, goods: Sprite[]): Sprite {
  let s = recolor(stallArt, { 'brick.1': base, 'brick.0': shade });
  // clear the fruit crates, then rebuild the posts and the counter's top plane
  s = cut(s, 1, 33, 46, 11);
  s = post(s, 3, 33, 6, '0wv0');
  s = post(s, 41, 33, 6, '0wv0');
  s = bar(s, 2, 39, 44, 1, '0');
  s = bar(s, 1, 40, 46, 4, '0');
  s = bar(s, 2, 40, 44, 4, 'w');
  // the goods stand on the back half of the top plane, evenly spread between the posts
  const room = 34 - goods.reduce((sum, g) => sum + g.w, 0);
  let x = 7 + Math.floor(room / (goods.length + 1));
  for (const g of goods) {
    s = paste(s, g, x, 42 - g.h);
    x += g.w + Math.floor(room / (goods.length + 1));
  }
  return s;
}

// A paper bag of popcorn in red and white stripes.
const popcorn = sprite(`
  .rqr.
  rqrrq
  y5y5y
  y5y5y
  y5y5x
  .y5x.
`);
// A cart wheel: a wooden rim, four spokes and an iron hub.
const wheel = sprite(`
  ..vvvvv..
  .vwwuwwv.
  vwwwuwwwv
  vwwwuwwwv
  vuuu3uuuv
  vwwwuwwwv
  vwwwuwwwv
  .vwwuwwv.
  ..vvvvv..
`);

// The cart's sign: a yellow diamond, a shape and no lettering.
const diamondSign = sprite(`
  ..qq..
  .qrrq.
  qrrrrp
  .qrrp.
  ..pp..
`);

/** A food cart, 32 x 44: a teal box on two wheels under a yellow and white parasol. */
export function foodCart(): Sprite {
  let s = canvas(32, 44);
  // the parasol: a shallow dome in six wedges, the last in shade, with a scalloped rim
  [6, 9, 11, 13, 14, 14, 14].forEach((hw, i) => {
    for (let x = 16 - hw; x < 16 + hw; x++) {
      const wedge = Math.floor(((x - (16 - hw)) * 6) / (2 * hw));
      const yellow = wedge % 2 === 0;
      s = bar(s, x, 2 + i, 1, 1, wedge === 5 ? '4' : wedge === 4 ? 'p' : yellow ? 'q' : '5');
    }
  });
  for (let x = 2; x < 28; x += 6) s = bar(s, x + 1, 9, 4, 1, 'p');
  s = bar(s, 15, 1, 2, 1, 'y');
  s = post(s, 15, 10, 13, '32');
  // the box: a wooden top with bags of popcorn on it, a teal face with a yellow diamond
  s = bars(s, 2, 22, 28, 'wwwv');
  s = bar(s, 3, 26, 26, 10, '7');
  s = bar(s, 26, 26, 3, 10, '6');
  s = bar(s, 3, 35, 26, 1, '6');
  s = paste(s, diamondSign, 13, 28);
  s = bar(s, 30, 27, 1, 2, 'v');
  s = paste(s, popcorn, 5, 17);
  s = paste(s, popcorn, 22, 17);
  s = inked(s);
  s = paste(s, inked(paste(canvas(11, 11), wheel, 1, 1)), 3, 32);
  s = paste(s, inked(paste(canvas(11, 11), wheel, 1, 1)), 18, 32);
  return s;
}
