/**
 * The carousel: a striped canopy with a row of bulbs, a pink drum, two horses on brass
 * poles and a round red deck. The horses rise and fall in turn; the bulbs glow at dusk.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { bar, canvas, inked, paste, post } from './kit';

const W = 48;
const H = 60;

// A small horse, facing right, 16 x 12: white, with a long muzzle that points forward and
// down, a mane (M) down the neck, a tail of the same colour, a saddle (S, T) and an ink eye.
const horseArt = `
  ..........M5....
  .........MM55...
  .........MM5505.
  ........MM555555
  .M......MM55.554
  MM.5555MM55.....
  M.555SSSS555....
  ..555STTS555....
  ..5555555554....
  ..55.....54.....
  ..54.....54.....
  ..54.....54.....
`;
const horse = (S: string, T: string, M: string): Sprite => sprite(horseArt.replace(/S/g, S).replace(/T/g, T).replace(/M/g, M));

/** Half the canopy's width on row r: a cone from the cap to the eave. */
const half = (r: number): number => 4 + Math.round(((r - 6) * 19) / 15);

/** Everything that does not move: canopy, valance and bulbs, drum, poles, deck. */
function frame(): Sprite {
  let s = canvas(W, H);
  // the canopy: eight wedges, red and white, the two on the right in shade
  for (let r = 6; r < 22; r++) {
    const hw = half(r);
    for (let x = 24 - hw; x < 24 + hw; x++) {
      const wedge = Math.floor(((x - (24 - hw)) * 8) / (2 * hw));
      const red = wedge % 2 === 0;
      const letter = wedge >= 6 ? (red ? 'x' : '4') : wedge === 0 ? 'z' : red ? 'y' : '5';
      s = bar(s, x, r, 1, 1, letter);
    }
  }
  // the valance: a yellow band with scallops under it and a bulb every six pixels
  s = bar(s, 1, 22, 46, 1, 'r');
  s = bar(s, 1, 23, 46, 3, 'q');
  for (let x = 2; x < 44; x += 6) s = bar(s, x, 26, 4, 1, 'p');
  for (let x = 4; x < 46; x += 6) s = bar(s, x, 23, 2, 2, 'c');
  // the cap
  s = paste(s, sprite(`
    .rq.
    rqqp
    .qp.
  `), 22, 3);
  // the drum and the two brass poles
  s = bar(s, 20, 27, 8, 21, '*');
  s = bar(s, 20, 27, 2, 21, '5');
  s = bar(s, 26, 27, 2, 21, '+');
  s = bar(s, 23, 31, 2, 6, 'f');
  for (const x of [8, 36]) s = post(s, x, 27, 21, 'rp');
  // the deck: the top of a disc, then its red face with a lit lip
  const deck = [15, 19, 21, 22, 22];
  deck.forEach((hw, i) => (s = bar(s, 24 - hw, 46 + i, hw * 2, 1, 'r')));
  s = bar(s, 2, 51, 44, 1, 'z');
  s = bar(s, 2, 52, 44, 5, 'y');
  s = bar(s, 3, 57, 42, 1, 'x');
  s = bar(s, 42, 52, 4, 5, 'x');
  for (let x = 6; x < 42; x += 8) s = bar(s, x, 53, 2, 2, 'q');
  return s;
}

/** One frame: the horses `left` and `right` pixels down their poles. */
function turn(left: number, right: number): Sprite {
  let s = frame();
  // each pole runs down through the saddle: it shows above the horse's back and under its belly
  s = paste(s, horse('y', 'q', 'y'), 2, 30 + left);
  s = paste(s, horse('9', 'r', 'q'), 30, 30 + right);
  // the drum and the valance stay in front of nothing: redraw the deck's lip over hooves
  s = bar(s, 2, 51, 44, 1, 'z');
  return inked(s);
}

/** Four frames: one horse rises as the other falls. */
export const carouselFrames: Sprite[] = [turn(0, 3), turn(1, 2), turn(3, 0), turn(2, 1)];

/** After dusk: the valance glows, its bulbs brightest, and so does the mirror on the drum. */
export const carouselGlow: Sprite = (() => {
  let s = bar(canvas(W, H), 1, 23, 46, 3, 'q');
  for (let x = 4; x < 46; x += 6) s = bar(s, x, 23, 2, 2, 'r');
  return bar(s, 23, 31, 2, 6, 'r');
})();
