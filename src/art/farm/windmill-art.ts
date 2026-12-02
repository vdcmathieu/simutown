import { slotIndex } from '../../core/palette';
import { sprite, stack } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import { compose, inked } from './ink';

// The windmill: a plaster tower that tapers from 36 pixels at the ground to 20 under a red
// cap, a red door that fills the middle tile (16 x 24, so a person fits), one window between
// the door and the sweep of the sails, and four sails that turn. The box is
// three tiles wide; the tower, the cap, the door and the window are small grids stamped on
// it, and the sails are drawn by rule, a sixteenth of a turn at a time, so every frame
// keeps the same arms.

const W = 48;
const H = 86;
/** The hub of the sails, in pixels of the box (between four pixels, so the arms balance). */
const HUB = [23.5, 22.5] as const;

const cap = sprite(`
  ........zzzzyyyy........
  .....zzzzzyyyyyyyyy.....
  ...zzzzyyyyyyyyyyyyyy...
  ..zzzyyyyyyyyyyyyyyyyx..
  .zzzyyyyyyyyyyyyyyyyyyx.
  .zzyyyyyyyyyyyyyyyyyyyx.
  zzyyyyyyyyyyyyyyyyyyyyxx
  zzyyyyyyyyyyyyyyyyyyyyxx
  zyyyyyyyyyyyyyyyyyyyyxxx
  zyyyyyyyyyyyyyyyyyyyxxxx
  yyyyyyyyyyyyyyyyyyxxxxxx
  xxxxxxxxxxxxxxxxxxxxxxxx
`);

/** One row of the tower, `inset` pixels in from its base on each side: lit plaster, shade on the right. */
function towerRow(inset: number, body = 'c'): string {
  const pad = '.'.repeat(6 + inset);
  return `${pad}${body.repeat(36 - 2 * inset - 5)}bbbaa${pad}`;
}

// 59 rows from the cap down: two rows of shadow under the eave, plaster, a stone plinth.
const tower = sprite(
  [
    ...Array.from({ length: 56 }, (_, i) => towerRow(8 - Math.floor((i * 9) / 59), i < 2 ? 'b' : 'c')),
    '......444444444444444444444444444444443333......',
    '......444444444444444444444444444444443333......',
    '......333333333333333333333333333333332222......',
  ].join('\n'),
);

// The door: a frame row and 23 rows of planks, with a brass knob at hand height.
const plank = 'uzyyxyyyxyyyxyyu';
const door = sprite(['uuuuuuuuuuuuuuuu', ...Array.from({ length: 23 }, (_, i) => (i === 11 || i === 12 ? 'uzyyxyyyxyyyxqqu' : plank))].join('\n'));

const window = sprite(`
  ..uuuu..
  .u8888u.
  u89f999u
  u999999u
  uuuuuuuu
  u899999u
  u999999u
  uwwwwwwu
  .uuuuuu.
`);

const windowGlow = sprite(`
  ..qqqq..
  .qqrrqq.
  .qrrrrq.
  ........
  .qrrrrq.
  .qqqqqq.
`);

const body = inked(compose(W, H, [tower, 0, 26], [cap, 12, 14], [door, 16, 61], [window, 20, 48]));

/** The lit window, for dusk: same box as the mill, only the glass. */
export const windmillGlow = compose(W, H, [windowGlow, 20, 49]);

// The direction of the first arm at each sixteenth of a turn (cosine, sine); the other
// three arms are quarter turns of it. Written out so that no frame depends on a maths library.
const TURNS: readonly (readonly [number, number])[] = [
  [1, 0],
  [0.9239, 0.3827],
  [0.7071, 0.7071],
  [0.3827, 0.9239],
];

const WOOD_LIT = slotIndex('wood.2');
const WOOD = slotIndex('wood.1');
const CLOTH = slotIndex('steel.5');
const CLOTH_BAR = slotIndex('steel.4');
const IRON = slotIndex('steel.2');

/** The four sails at one sixteenth of a turn: a 2-pixel stock 20 long, a cloth 5 wide on one side of it. */
function sails(turn: number): Sprite {
  const px = new Uint8Array(W * H);
  let [c, s] = TURNS[turn]!;
  for (let arm = 0; arm < 4; arm++) {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const dx = x - HUB[0];
        const dy = y - HUB[1];
        const along = dx * c + dy * s;
        const across = dy * c - dx * s;
        if (along < 0 || along > 20) continue;
        if (Math.abs(across) <= 1) px[y * W + x] = across < 0 ? WOOD_LIT : WOOD;
        else if (along >= 6 && across > 1 && across <= 6) px[y * W + x] = across > 5 || Math.floor(along) % 5 === 0 ? CLOTH_BAR : CLOTH;
      }
    }
    [c, s] = [-s, c];
  }
  for (let y = 21; y <= 24; y++) for (let x = 22; x <= 25; x++) px[y * W + x] = IRON;
  return inked({ w: W, h: H, px, ax: 0, ay: H });
}

/** The windmill's four frames: the sails a sixteenth of a turn further in each. */
export const windmillFrames: Sprite[] = [0, 1, 2, 3].map((turn) => stack(body, sails(turn)));
