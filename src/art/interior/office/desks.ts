// Desks and their chairs: the swivel chair from the front and from behind, the office desk,
// the bench desk of the open plan, the manager's wooden desk and a desk lamp.
//
// A desk is 22 pixels tall with a closed front, so it hides the feet of whoever stands
// behind it. A desk carries no seat: its sitter sits on the `swivel-chair` put on the tile
// behind it, where the desk hides their lap and the screen, seen from behind, stops under
// their chin. Leave a free tile beside each chair, for the sitter to step from.
import type { PropDef } from '../../../core/types';
import { Canvas, glow, type Mat, outlined, WOOD } from '../draw';
import { inColour, TONES } from './kit';

/** The back of a flat screen on its stand: 12 wide, 8 tall, in pale steel. Low, so the face of whoever works behind it shows. */
export const screenBack = `
  .4444444443.
  444444444432
  433322333332
  433333333332
  433333333332
  .2222222222.
  ....3322....
  ...333322...
`;

/** A mug, 4 x 4, in the two tones given. */
export const mug = (tone: string, shade: string) => `
  ${tone}${tone}${tone}.
  ${tone}${tone}${shade}${shade}
  ${tone}${tone}${shade}.
  ${shade}${shade}${shade}.
`;
/** A low pile of paper, 7 x 3. */
export const papers = `
  5555554
  5444454
  4444443
`;

/**
 * The body of a desk `w` pixels wide with its top's back edge on row `y`: a white top 6
 * rows deep, its lip, a closed front 10 rows tall in `front`, and steel feet. 20 rows.
 */
export function deskBody(c: Canvas, y: number, w: number, [light, base, shade]: Mat): void {
  c.rect(1, y, w - 2, 6, 'c').rect(w - 2, y, 1, 6, 'b').rect(1, y + 6, w - 2, 1, 'b');
  c.rect(2, y + 7, w - 4, 10, base).rect(2, y + 7, w - 4, 1, light).rect(w - 3, y + 7, 1, 10, shade).rect(2, y + 16, w - 4, 1, shade);
  c.rect(2, y + 17, 2, 3, '3').rect(w - 4, y + 17, 2, 3, '2');
}

// A swivel chair facing the viewer: a tall rounded back that shows over a sitter's head,
// steel arms, a cushion, a column and a base on three casters.
function swivelArt(): string {
  const c = new Canvas(16, 27);
  c.rect(4, 1, 8, 1, '7').rect(3, 2, 10, 1, '7').rect(2, 3, 12, 12, '7');
  c.rect(12, 3, 2, 12, '6').rect(2, 14, 12, 1, '6').rect(3, 15, 10, 1, '0');
  c.rect(1, 13, 2, 5, '3').rect(1, 13, 2, 1, '4').rect(13, 13, 2, 5, '2').rect(13, 13, 2, 1, '3');
  c.rect(3, 16, 10, 3, '7').rect(3, 19, 10, 2, '6');
  c.rect(7, 21, 1, 2, '3').rect(8, 21, 1, 2, '2');
  c.rect(3, 23, 10, 1, '3').rect(2, 24, 2, 2, '1').rect(7, 24, 2, 2, '1').rect(12, 24, 2, 2, '1');
  return c.text();
}

// The same chair from behind: the back panel stands in front of its sitter and hides
// their body, never their head.
function swivelBackArt(): string {
  const c = new Canvas(16, 14);
  c.rect(3, 1, 10, 1, '7').rect(2, 2, 12, 7, '7').rect(12, 2, 2, 7, '6').rect(2, 8, 12, 1, '6');
  c.rect(5, 4, 6, 1, '6');
  c.rect(7, 9, 1, 2, '3').rect(8, 9, 1, 2, '2');
  c.rect(3, 11, 10, 1, '3').rect(2, 12, 2, 1, '1').rect(7, 12, 2, 1, '1').rect(12, 12, 2, 1, '1');
  return c.text();
}

// The office desk: two tiles, a wooden front with an inset panel, one screen seen from
// behind over its left half, where its sitter is, and a teal mug and a pile of paper.
function officeDeskArt(): string {
  const c = new Canvas(32, 26);
  deskBody(c, 5, 32, WOOD);
  c.rect(4, 14, 24, 6, 'u').rect(5, 15, 23, 5, 'v').rect(5, 15, 22, 4, 'w');
  c.stamp(screenBack, 2, 3);
  c.stamp(mug('7', '6'), 18, 6);
  c.stamp(papers, 23, 7);
  return c.text();
}

// The bench desk of the open plan: two places side by side on one white top, a screen
// each, and a painted front.
function benchDeskArt(): string {
  const c = new Canvas(32, 26);
  deskBody(c, 5, 32, ['7', '7', '6']);
  c.rect(15, 5, 1, 6, 'b').rect(15, 12, 2, 10, '6');
  c.stamp(screenBack, 2, 3);
  c.stamp(screenBack, 18, 3);
  c.px(6, 5, 'q').px(7, 5, 'q');
  return c.text();
}

// The manager's desk: three tiles of varnished wood with a panelled front, a green
// blotter, a brass name bar (no lettering), a pile of paper and a red mug.
function managerDeskArt(): string {
  const c = new Canvas(48, 25);
  c.rect(1, 4, 46, 6, 'w').rect(46, 4, 1, 6, 'v').rect(1, 10, 46, 1, 'v').rect(1, 11, 46, 1, 'u');
  c.rect(2, 12, 44, 10, 'v').rect(45, 12, 1, 10, 'u');
  for (const x of [4, 19, 34]) c.rect(x, 13, 11, 7, 'u').rect(x + 1, 14, 10, 6, 'w').rect(x + 1, 14, 10, 5, 'v');
  c.px(9, 16, 'q').px(39, 16, 'q');
  c.rect(2, 22, 44, 1, 'w').rect(2, 23, 44, 1, 'u');
  c.rect(17, 5, 14, 4, 'h').rect(30, 5, 1, 4, 'g').rect(17, 8, 14, 1, 'g');
  c.rect(20, 9, 8, 1, 'q').rect(20, 10, 8, 1, 'p');
  c.stamp(papers, 5, 5);
  c.stamp(mug('z', 'y'), 38, 5);
  return c.text();
}

// A desk lamp to stand on a desk's own tile: a teal shade on a bent steel arm. The sprite
// is 28 tall and empty below, so the lamp's foot rests on a desk top 22 pixels up.
const deskLampArt = `
  ................
  ....7777776.....
  ...777777766....
  ..77777777666...
  ..cccccccccb....
  .......32.......
  .......32.......
  ......3322......
  .....333322.....
  ................
`;
const lampRows = deskLampArt.trim().split('\n').map((r) => r.trim());
const liftedLamp = [...lampRows, ...Array<string>(18).fill('.'.repeat(16))].join('\n');

const chair: PropDef = { id: 'swivel-chair', sprite: outlined(swivelArt()), footprint: { w: 1, h: 1 }, seats: { seat: { x: 8, y: 0, dir: 'down' } } };
const chairBack: PropDef = {
  id: 'swivel-chair-back',
  sprite: outlined(swivelBackArt()),
  footprint: { w: 1, h: 1 },
  // the sitter sits behind the chair's back, which hides their lower half
  seats: { seat: { x: 8, y: -5, dir: 'up' } },
};

/** Desks, swivel chairs in three colours, and the desk lamp. */
export const deskProps: Record<string, PropDef> = {
  'swivel-chair': chair,
  'swivel-chair-back': chairBack,
  'swivel-chair-red': inColour(chair, 'swivel-chair-red', TONES.red!),
  'swivel-chair-red-back': inColour(chairBack, 'swivel-chair-red-back', TONES.red!),
  'swivel-chair-plum': inColour(chair, 'swivel-chair-plum', TONES.plum!),
  'swivel-chair-plum-back': inColour(chairBack, 'swivel-chair-plum-back', TONES.plum!),
  'office-desk': { id: 'office-desk', sprite: outlined(officeDeskArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  // no `front` place: a bench desk may stand on the bottom row of a room, its sitters behind it
  'bench-desk': { id: 'bench-desk', sprite: outlined(benchDeskArt()), footprint: { w: 2, h: 1 } },
  'manager-desk': { id: 'manager-desk', sprite: outlined(managerDeskArt()), footprint: { w: 3, h: 1 }, places: { front: { dx: 1, dy: 1 } } },
  'desk-lamp': {
    id: 'desk-lamp',
    sprite: outlined(liftedLamp),
    emissive: glow(liftedLamp, { c: 'r', b: 'q' }),
    castHeight: 0,
    lights: [{ dx: 8, dy: -22, radius: 30, slot: 'ochre.2' }],
  },
};
