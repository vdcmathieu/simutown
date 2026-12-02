/**
 * What stands on a flat roof: an antenna, a vent, a water tank, a stair hut, a dish, a
 * skylight. Each is a small outlined sprite that `makeOffice` stands on a roof band, and
 * shape signs for a fascia. Glow grids hold only the pixels that light up at dusk.
 */
import { sprite, type Sprite } from '../../core/sprite';

const ANTENNA = `
  ...00...
  ..0zy0..
  ..0yx0..
  ...00...
  ...00...
  ..0320..
  ..0320..
  .003200.
  03333220
  .003200.
  ..0320..
  ..0320..
  ..0320..
  .003200.
  03333220
  .003200.
  ..0320..
  ..0320..
  ..0320..
  ..0320..
  ..0320..
  .033220.
  03332220
  00000000
`;

/** A mast with two cross arms and a red beacon on top, 8 x 24. */
export const antennaArt: Sprite = sprite(ANTENNA);

/** The beacon of the antenna, lit: only its red pixels. */
export const antennaGlowArt: Sprite = sprite(ANTENNA.replace(/[^xyz\s]/g, '.'));

/** A boxy vent with a louvred front, 12 x 9. */
export const ventArt: Sprite = sprite(`
  .0000000000.
  055555555540
  044444444430
  032323232320
  044444444430
  032323232320
  044444444430
  033333333320
  000000000000
`);

/** A round water tank on short legs, with a conical lid, 14 x 16. */
export const tankArt: Sprite = sprite(`
  ......00......
  ....00ww00....
  ..00wwwwvv00..
  .0wwwwwwvvvv0.
  .000000000000.
  .0wwwvvvvvvu0.
  .0wwwvvvvvvu0.
  .033333333320.
  .0wwwvvvvvvu0.
  .0wwwvvvvvvu0.
  .0wwwvvvvvvu0.
  .033333333320.
  .0wwwvvvvvvu0.
  .000000000000.
  ..020....020..
  ..000....000..
`);

/** A stair hut: a small box with a slate door, where the stairs reach the roof. 14 x 13. */
export const stairHutArt: Sprite = sprite(`
  .000000000000.
  05555555555540
  04444444444430
  00000000000000
  .0444444444430
  .0442222444430
  .0442112444430
  .0442112444430
  .0442112444430
  .0442q12444430
  .0442112444430
  .0442112444430
  .000000000000.
`);

/** A satellite dish on a stub, tilted to the upper left. 10 x 11. */
export const dishArt: Sprite = sprite(`
  ..0000....
  .055540...
  05544430..
  05444330..
  05443320..
  .0433200..
  ..00020...
  ....0320..
  ....0320..
  ...033220.
  ...000000.
`);

/** A skylight: a low glazed box. 16 x 7. */
export const skylightArt: Sprite = sprite(`
  .00000000000000.
  0444444444444430
  0488888388888830
  049f999399999930
  0499999399f99930
  0333333333333320
  0000000000000000
`);

/** A pair of air-conditioning units with round fans, 16 x 8. */
export const acUnitsArt: Sprite = sprite(`
  .000000..000000.
  0555554005555540
  0432234004322340
  0423324004233240
  0423324004233240
  0432234004322340
  0333332003333320
  0000000000000000
`);

/** Shape signs for a fascia, 10 x 8: a disc, a triangle, a diamond. Drawn on a board of their own. */
export const SIGNS: Record<'disc' | 'triangle' | 'diamond' | 'bars', Sprite> = {
  disc: sprite(`
    0000000000
    0ccc66ccc0
    0cc6776cc0
    0c677776c0
    0c677776c0
    0cc6776cc0
    0bbb66bbb0
    0000000000
  `),
  triangle: sprite(`
    0000000000
    0cccc*ccc0
    0ccc+*+cc0
    0ccc***cc0
    0cc+***+c0
    0cc*****c0
    0bbbbbbbb0
    0000000000
  `),
  diamond: sprite(`
    0000000000
    0cccqqccc0
    0ccqrrqcc0
    0cqrrqqpc0
    0cqrqqqpc0
    0ccqqppcc0
    0bbbppbbb0
    0000000000
  `),
  bars: sprite(`
    0000000000
    0cccccccc0
    0cyycc99c0
    0cyycc99c0
    0cyycc99c0
    0cyycc98c0
    0bxxbb88b0
    0000000000
  `),
};
