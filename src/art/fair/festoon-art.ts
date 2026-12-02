/**
 * Strings across the green: two striped end poles, a span of bunting and a span of paper
 * lanterns. Every piece is 44 px tall, and the string is one ink line that leaves each side
 * of a span on row STRING, so pieces join without a seam:
 *
 *   bunting-pole-left, any number of spans (bunting or lantern-string), bunting-pole-right
 */
import { type Sprite, sprite } from '../../core/sprite';
import { bar, canvas, inked, only, paste } from './kit';

const H = 44;
const STRING = 6;

/** A red and white striped pole with a brass ball, in the middle of a 16 px tile. */
function pole(): Sprite {
  let s = canvas(16, H);
  for (let r = 5; r < H - 1; r++) {
    // stripes 3 rows tall that climb one row from each column to the next
    const red = (n: number) => Math.floor(n / 3) % 2 === 0;
    s = bar(s, 6, r, 1, 1, red(r) ? 'z' : '5');
    s = bar(s, 7, r, 1, 1, red(r + 1) ? 'y' : '5');
    s = bar(s, 8, r, 1, 1, red(r + 2) ? 'x' : '4');
  }
  s = bar(s, 5, H - 3, 5, 2, '3');
  s = bar(s, 9, H - 3, 1, 2, '2');
  s = paste(s, sprite(`
    .rrq.
    rrqqp
    rqqqp
    .qpp.
  `), 5, 1);
  return inked(s);
}

/** The left end: the string leaves the pole and settles on the string row at the right side. */
export function poleLeft(): Sprite {
  let s = pole();
  s = bar(s, 10, STRING, 3, 1, '0');
  return bar(s, 13, STRING, 3, 1, '0');
}

/** The right end, its string arriving from the left. */
export function poleRight(): Sprite {
  let s = pole();
  s = bar(s, 3, STRING, 3, 1, '0');
  return bar(s, 0, STRING, 3, 1, '0');
}

// One pennant, 6 px of cloth wide: B base, S its shaded right side.
const flagArt = `
  BBBBBS
  BBBBBS
  .BBBS.
  .BBBS.
  ..BS..
  ..BS..
`;
const flag = (B: string, S: string): Sprite => sprite(flagArt.replace(/B/g, B).replace(/S/g, S));

/** A span of bunting, 32 px: four pennants in red, yellow, blue and pink under the string. */
export function bunting(): Sprite {
  let s = canvas(32, H);
  [flag('y', 'x'), flag('q', 'p'), flag('9', '8'), flag('*', '+')].forEach((f, i) => (s = paste(s, f, 1 + i * 8, STRING + 1)));
  s = inked(s);
  return bar(s, 0, STRING, 32, 1, '0');
}

// One paper lantern, 6 px of paper wide: a dark cap and foot, L light, B base, S shade.
const lanternArt = `
  .uuuu.
  LBBBBS
  LBBBBS
  LBBBBS
  LBBBBS
  LBBBBS
  LBBBBS
  .uuuu.
`;
const lantern = (L: string, B: string, S: string): Sprite =>
  sprite(lanternArt.replace(/L/g, L).replace(/B/g, B).replace(/S/g, S));

/** A span of paper lanterns, 32 px: four lanterns, every other one on a longer thread. */
export function lanternString(): Sprite {
  let s = canvas(32, H);
  const looks = [lantern('z', 'y', 'x'), lantern('r', 'q', 'p'), lantern('7', '7', '6'), lantern('*', '*', '+')];
  looks.forEach((l, i) => {
    const drop = i % 2 === 0 ? 1 : 4;
    s = paste(s, l, 1 + i * 8, STRING + 1 + drop);
    s = bar(s, 3 + i * 8, STRING + 1, 1, drop, '0');
  });
  s = inked(s);
  return bar(s, 0, STRING, 32, 1, '0');
}

/** The lanterns after dusk: the paper keeps its colour and its heart turns to lamplight. */
export function lanternGlow(): Sprite {
  const day = lanternString();
  const paper = only(day, {
    'brick.1': 'brick.2', 'brick.2': 'ochre.3', 'brick.0': 'brick.1',
    'ochre.2': 'ochre.3', 'ochre.3': 'ochre.3', 'ochre.1': 'ochre.2',
    'teal.1': 'teal.1', 'teal.0': 'teal.1',
    'rose.1': 'rose.1', 'rose.0': 'rose.1',
  });
  let s = paper;
  // a lamplight heart, 2 x 4, in the middle of each lantern
  [1, 4, 1, 4].forEach((drop, i) => (s = bar(s, 3 + i * 8, STRING + 3 + drop, 2, 4, 'r')));
  return s;
}
