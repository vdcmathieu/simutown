/**
 * The playground: a swing set, a slide, a seesaw and a sandpit, in painted metal and wood.
 * Frames are bars of three tones (light on top and left, shade below and right); the small
 * parts are text grids. See kit.ts.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { bar, bars, canvas, cut, inked, paste, post } from './kit';

/** A blue A-frame, 48 x 40, with two red seats on chains. */
export function swingSet(): Sprite {
  let s = canvas(48, 40);
  // the splayed legs, one step outwards every 9 rows
  for (let r = 5; r < 39; r++) {
    const d = Math.floor((r - 5) / 9);
    s = post(s, 4 - d, r, 1, 'f98');
    s = post(s, 41 + d, r, 1, 'f98');
  }
  s = bars(s, 3, 1, 42, 'f998');
  for (const x of [8, 26]) {
    s = bar(s, x, 5, 1, 26, '4');
    s = bar(s, x + 14, 5, 1, 26, '3');
    s = bars(s, x, 31, 15, 'zzyx');
    s = bar(s, x + 13, 31, 2, 3, 'x');
  }
  return inked(s);
}

/** A red ladder tower and a yellow chute, 48 x 40. */
export function slide(): Sprite {
  let s = canvas(48, 40);
  // the chute: 21 rows down over 27 columns, then a flat run-out
  for (let x = 14; x < 47; x++) {
    const top = x <= 40 ? 12 + Math.round((x - 14) * 0.78) : 33;
    s = bars(s, x, top, 1, 'rrqqqp');
  }
  s = bar(s, 45, 33, 2, 6, 'p');
  s = post(s, 29, 31, 8, 'yx');
  // the tower: two posts, a hand rail, a deck and four rungs
  s = post(s, 2, 4, 35, 'zy');
  s = post(s, 12, 4, 35, 'yx');
  s = bars(s, 2, 2, 12, 'zy');
  s = bars(s, 4, 13, 8, 'zzyx');
  for (const r of [20, 25, 30, 35]) s = bars(s, 4, r, 8, 'yx');
  return inked(s);
}

/** A red plank on a blue stand, 48 x 22: the left end rests on the ground. */
export function seesaw(): Sprite {
  let s = canvas(48, 22);
  for (let r = 11; r < 21; r++) {
    const half = 3 + Math.floor((r - 11) / 2);
    s = bar(s, 24 - half, r, half * 2, 1, r === 11 ? 'f' : '9');
    s = bar(s, 24 + half - 2, r, 2, 1, '8');
  }
  const top = (x: number) => 17 - Math.round(((x - 2) * 10) / 43);
  for (let x = 2; x < 46; x++) s = bars(s, x, top(x), 1, 'zyyx');
  // a yellow T handle near each end
  for (const x of [13, 33]) {
    s = bar(s, x, top(x) - 5, 2, 5, 'q');
    s = bar(s, x - 1, top(x) - 6, 4, 2, 'r');
    s = bar(s, x + 2, top(x) - 5, 1, 1, 'p');
  }
  return inked(s);
}

// Toys in the sand: a red bucket, a blue spade and a small heap. No ink: the pit is flat.
const bucket = sprite(`
  .zzzz.
  zxxxxy
  zyyyyx
  .yyyx.
  .yyyx.
`);
const spade = sprite(`
  .99
  .98
  ..w
  ..w
  ..v
`);
const heap = sprite(`
  ..ccc..
  .cbbbb.
  abbbbba
`);

/** A wooden frame full of sand, 32 x 30. A flat prop: people stand in it. */
export function sandpit(): Sprite {
  let s = canvas(32, 30);
  s = bar(s, 0, 0, 32, 30, 'v');
  s = bar(s, 0, 0, 32, 2, 'w');
  s = bar(s, 0, 0, 2, 28, 'w');
  s = bar(s, 0, 28, 32, 2, 'u');
  s = bar(s, 3, 3, 26, 22, 'r');
  // the frame's shade on the sand along the top and the left
  s = bar(s, 3, 3, 26, 1, 'a');
  s = bar(s, 3, 3, 1, 22, 'a');
  s = bar(s, 12, 9, 3, 1, 'b');
  s = bar(s, 19, 20, 4, 1, 'b');
  s = bar(s, 7, 17, 2, 1, 'b');
  s = paste(s, heap, 17, 7);
  s = paste(s, bucket, 8, 11);
  s = paste(s, spade, 22, 13);
  for (const [x, y] of [[0, 0], [31, 0], [0, 29], [31, 29]] as const) s = cut(s, x, y, 1, 1);
  return s;
}
