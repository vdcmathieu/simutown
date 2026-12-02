import { standing } from './ink';

// The farm's small structures, drawn as fills (see ink.ts): the hen house, the gate that
// closes a fence, and the silo.

/** A hen house on legs: a red tiled roof, upright planks, a dark pop-hole and a ramp. */
export const henHouse = standing(`
  ................................
  ....zzzzzzzzzzzzzzzzzzzzzzzz....
  ...zzzzzzzzzzzzzzzzzzzzzzzzzz...
  ...yyyyyyyyyyyyyyyyyyyyyyyyyx...
  ..yyyyyzzyyyyyyyyyyzzyyyyyyyyx..
  ..xxyyyyyxxxyyyyyyyyxxyyyyyxxx..
  ..yyyyyyyyyyyyzzyyyyyyyyyyyyyx..
  .yyyzzyyyyyyyyyyyyyyyyyzzyyyyyx.
  .xxxxyyyyxxxxyyyyyxxxyyyyyxxxxx.
  .zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz.
  .yyyyyyyyyyyyyyyyyyyyyyyyyyyyyx.
  .xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.
  ...vvvvvvvvvvvvvvvvvvvvvvvvvu...
  ...wwwwwvwwwwwvwwwwwvwwwwwvwu...
  ...wwwwwvwwwwwvwwwwwvwwwwwvwu...
  ...wwwwwvwwwuuuuuuwwvwwwwwvwu...
  ...wwwwwvwwuuuuuuuuwvwwwwwvwu...
  ...wwwwwvwwuuuuuuuuwvwwwwwvwu...
  ...wwwwwvwwuuuuuuuuwvwwwwwvwu...
  ...wwwwwvwwuuuuuuuuwvwwwwwvwu...
  ...wwwwwvwwuuuuuuuuwvwwwwwvwu...
  ...wwwwwvwwuuuuuuuuwvwwwwwvwu...
  ...uuuuuuuuwwwwwwwwuuuuuuuuuu...
  ....vu.....vvvvvvvv......vu.....
  ....vu.....wwwwwwww......vu.....
  ....vu....vvvvvvvvvv.....vu.....
  ....vu....wwwwwwwwww.....vu.....
  ....vu...vvvvvvvvvvvv....vu.....
  ....vu...wwwwwwwwwwww....vu.....
  ....vu...uuuuuuuuuuuu....vu.....
  ................................
`);

/**
 * A farm gate, two tiles wide: a whitewashed leaf of two rails and four uprights between
 * two tall wooden posts. Its rails sit on the rows of `fence-h` (6-7 and 11-12), and each post
 * closes the box on its side, so a fence rail runs straight into it.
 */
export const farmGate = standing(`
  ................................
  ................................
  .ww..........................ww.
  .wv..........................wv.
  .wv.cc....................cc.wv.
  .wv.cc....................cc.wv.
  .wv2cccccccccccccccccccccccc2wv.
  .wv.caaaaaaaaaaaaaaaaaaaaaaa.wv.
  .wv.cc.....ca......ca.....ca.wv.
  .wv.cc.....ca......ca.....ca.wv.
  .wv.cc.....ca......ca.....ca.wv.
  .wv2cccccccccccccccccccccccc2wv.
  .wv.caaaaaaaaaaaaaaaaaaaaaaa.wv.
  .wv.ca....................ca.wv.
  .wu..........................wu.
  ................................
`);

// The silo: a steel drum under a dome, with a red band below the dome and a hoop every
// eight rows. Three tones of steel: lit on the left, in shade on the right.
const drum = '.....5544444444444444443333.....';
const hoop = '.....4433333333333333333333.....';
const hatch = '.....5544444433333344443333.....';
const hatchDoor = '.....5544444434444344443333.....';

/** A grain silo, two tiles wide and almost four tall. */
export const silo = standing(
  [
    '................................',
    '.............555444.............',
    '..........555544444433..........',
    '........5555444444444333........',
    '.......555544444444443333.......',
    '......55544444444444443333......',
    '.....5554444444444444443333.....',
    drum,
    '....333333333333333333333333....',
    '.....zzyyyyyyyyyyyyyyyyyyxx.....',
    '.....zzyyyyyyyyyyyyyyyyyyxx.....',
    '.....xxxxxxxxxxxxxxxxxxxxxx.....',
    ...[0, 1, 2, 3].flatMap(() => [drum, drum, drum, drum, drum, drum, drum, hoop]),
    drum,
    drum,
    hatch,
    hatchDoor,
    hatchDoor,
    hatchDoor,
    hatchDoor,
    hatchDoor,
    '....44444444444444444444333.....',
    '....33333333333333333333333.....',
    '................................',
  ].join('\n'),
);
