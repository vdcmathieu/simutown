/**
 * Picnics: a gingham blanket laid on the lawn (flat, no ink) and a wooden picnic table
 * with a bench on each long side.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { bar, canvas, cut, grid, paste } from './kit';

// What is on the blanket, seen from above. No brick in it, so the blanket recolours alone.
const basket = sprite(`
  .vvvvvvv.
  vwwvwwvwv
  vwvwwvwwv
  vvwwvwwvv
  vwwvwwvwv
  uvvvvvvvu
  .uuuuuuu.
`);
const plate = sprite(`
  .555.
  55q55
  5qp55
  .444.
`);
const cup = sprite(`
  99
  98
`);

/** A red gingham blanket, 32 x 22, with a basket and two plates. Recolour brick for the others. */
export function blanket(): Sprite {
  let s = canvas(32, 22);
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 32; x++) {
      const band = (n: number) => Math.floor((n + 2) / 3) % 2 === 0;
      const letter = band(x) && band(y) ? 'y' : band(x) || band(y) ? 'z' : '5';
      s = bar(s, x, y, 1, 1, letter);
    }
  }
  // the blanket's own dark tone along its lower edge, so it lies on the lawn
  s = bar(s, 0, 21, 32, 1, 'x');
  for (const [x, y] of [[0, 0], [31, 0], [0, 21], [31, 21]] as const) s = cut(s, x, y, 1, 1);
  s = paste(s, basket, 20, 3);
  s = paste(s, plate, 5, 5);
  s = paste(s, plate, 12, 13);
  s = paste(s, cup, 12, 4);
  s = paste(s, cup, 22, 15);
  return s;
}

/**
 * A picnic table, 32 x 22: the far bench, the board with a gingham runner (its back edge
 * 18 px above the base line, so it hides the lap of whoever sits behind it), the table's
 * legs, and the near bench in front. The benches are shorter than the board.
 */
export const picnicTable: Sprite = grid(`
  ....000000000000000000000000....
  ...0wwwwwwwwwwwwwwwwwwwwwwwv0...
  ...0vvvvvvvvvvvvvvvvvvvvvvvu0...
  .000000000000000000000000000000.
  0wwwwwwwwwwyyzzyyzzyywwwwwwwwww0
  0wwwwwwwwwwyyzzyyzzyywwwwwwwwwv0
  0vvvvvvvvvvzz55zz55zzvvvvvvvvvv0
  0wwwwwwwwwwzz55zz55zzwwwwwwwwwv0
  0wwwwwwwwwwyyzzyyzzyywwwwwwwwwv0
  0wwwwwwwwwwyyzzyyzzyywwwwwwwwwv0
  0vvvvvvvvvvxxyyxxyyxxvvvvvvvvvu0
  0uuuuuuuuuuxxxxxxxxxxuuuuuuuuuu0
  .000000000000000000000000000000.
  ..0vu0....................0vu0..
  ..0vu0000000000000000000000vu0..
  ..00wwwwwwwwwwwwwwwwwwwwwwwv00..
  ...0wwwwwwwwwwwwwwwwwwwwwwwv0...
  ...0vvvvvvvvvvvvvvvvvvvvvvvu0...
  ...00000000000000000000000000...
  ....0vu0................0vu0....
  ....0vu0................0vu0....
  ....0000................0000....
`);
