// Cubicle partitions, as a run that joins like the fence of the street, and the cubicle
// desk: a booth of partition with a desk in it.
//
// A partition is 20 pixels tall: fabric in a strong colour under a pale steel cap, on a
// steel rail. An east-west run is `partition-h-left`, any number of `partition-h`, then
// `partition-h-right`, so it ends on a post at both ends. A north-south run is
// `partition-v` pieces under a `partition-v-top`, or under any horizontal piece at a
// corner: we see the cap of a `v` piece from above, 4 pixels wide, and its end face.
import type { PropDef } from '../../../core/types';
import { Canvas, outlined } from '../draw';
import { mug, papers } from './desks';
import { inColour, type OpenSide, outlinedOpen, TONES } from './kit';

/** One tile of an east-west run. `post` puts a steel post at that end and stops the piece there. */
function hArt(post?: 'left' | 'right'): string {
  const c = new Canvas(16, 20);
  const [x0, x1] = post === 'left' ? [5, 15] : post === 'right' ? [0, 10] : [0, 15];
  const w = x1 - x0 + 1;
  c.rect(x0, 1, w, 1, '4').rect(x0, 2, w, 1, '3');
  c.rect(x0, 3, w, 13, '7').rect(x0, 15, w, 1, '6');
  c.rect(x0, 16, w, 2, '3').rect(x0, 18, w, 1, '2');
  // a seam where two panels meet, on the tile's right edge
  if (post !== 'right') c.rect(15, 3, 1, 13, '6');
  if (post === 'left') c.rect(5, 1, 3, 18, '4').rect(7, 2, 1, 17, '3').rect(5, 18, 3, 1, '3');
  if (post === 'right') c.rect(8, 1, 3, 18, '3').rect(8, 1, 1, 18, '4').rect(10, 2, 1, 17, '2').rect(8, 18, 3, 1, '2');
  return c.text();
}

/**
 * One tile of a north-south run: 16 rows of cap seen from above, then the end face, 20
 * tall. The piece below covers the face with its own cap, so only the last one shows it.
 * `closed` rounds off the north end; without it the cap runs to the top of the box.
 */
function vArt(closed: boolean): string {
  const c = new Canvas(16, 36);
  const y0 = closed ? 1 : 0;
  c.rect(6, y0, 4, 16 - y0, '4').rect(9, y0, 1, 16 - y0, '3');
  c.rect(6, 16, 4, 1, '3');
  c.rect(6, 17, 4, 15, '7').rect(9, 17, 1, 15, '6').rect(6, 31, 4, 1, '6');
  c.rect(6, 32, 4, 2, '3').rect(6, 34, 4, 1, '2');
  return c.text();
}

// The cubicle desk: a back panel with notes pinned to it, two wings that come towards
// us, and between them a white desk with a pedestal of drawers, a laptop seen from the
// side, paper and a mug. Its sitter faces the back panel, on a `swivel-chair-back` put
// on the tile below the booth's left half.
function cubicleArt(): string {
  const c = new Canvas(32, 35);
  // the back panel
  c.rect(1, 1, 30, 1, '4').rect(1, 2, 30, 1, '3').rect(1, 3, 30, 12, '7');
  c.rect(7, 6, 3, 3, 'q').rect(9, 6, 1, 3, 'p').rect(12, 8, 3, 3, '*').rect(14, 8, 1, 3, '+').rect(17, 5, 4, 3, 'c').rect(20, 5, 1, 3, 'b');
  // the wings: cap from above, then the end face
  for (const x of [1, 28]) {
    c.rect(x, 1, 3, 13, '4').rect(x + 2, 1, 1, 13, '3').rect(x, 13, 3, 1, '3');
    c.rect(x, 14, 3, 18, '7').rect(x + 2, 14, 1, 18, '6').rect(x, 32, 3, 1, '3').rect(x, 33, 3, 1, '2');
  }
  c.rect(4, 3, 1, 31, '0').rect(27, 3, 1, 31, '0');
  // the desk: top, lip, knee space, drawers
  c.rect(5, 15, 22, 6, 'c').rect(26, 15, 1, 6, 'b').rect(5, 21, 22, 1, 'b');
  c.rect(5, 22, 22, 12, '6').rect(5, 22, 2, 12, '3');
  c.rect(18, 22, 9, 12, '4').rect(26, 22, 1, 12, '3').rect(18, 33, 9, 1, '3');
  for (const y of [25, 29]) c.rect(18, y, 8, 1, '3').rect(21, y + 2, 3, 1, '2');
  // a laptop from the side: its base on the desk, its lid leaning back to the right
  c.rect(17, 18, 7, 1, '4').rect(17, 19, 7, 1, '3');
  c.rect(23, 14, 2, 4, '3').rect(24, 10, 2, 5, '3').rect(25, 10, 1, 5, '2').rect(23, 14, 1, 4, 'f');
  c.stamp(papers, 6, 17);
  c.stamp(mug('z', 'y'), 14, 15);
  return c.text();
}

const open: Record<string, OpenSide[]> = {
  'partition-h': ['left', 'right'],
  'partition-h-left': ['right'],
  'partition-h-right': ['left'],
  'partition-v': ['top'],
  'partition-v-top': [],
};
const arts: Record<string, string> = {
  'partition-h': hArt(),
  'partition-h-left': hArt('left'),
  'partition-h-right': hArt('right'),
  'partition-v': vArt(false),
  'partition-v-top': vArt(true),
};

const teal: PropDef[] = Object.entries(arts).map(([id, art]) => ({
  id,
  sprite: outlinedOpen(art, open[id]!),
  footprint: { w: 1, h: 1 },
  // a partition is chest-high: its shadow is cast from its 20 pixels, not from the box
  castHeight: 20,
}));
const cubicle: PropDef = {
  id: 'cubicle-desk',
  sprite: outlined(cubicleArt()),
  // two tiles deep: the booth's back half is as solid as its desk, so nobody stands in it
  footprint: { w: 2, h: 2 },
  castHeight: 20,
  seats: { seat: { x: 8, y: 11, dir: 'up' } },
  places: { front: { dx: 1, dy: 1 } },
};
const all = [...teal, ...teal.map((p) => inColour(p, p.id.replace('partition', 'partition-rose'), TONES.rose!)), cubicle, inColour(cubicle, 'cubicle-desk-rose', TONES.rose!)];

/** Partitions in teal and in rose, and the cubicle desk in both. */
export const partitionProps: Record<string, PropDef> = Object.fromEntries(all.map((p) => [p.id, p]));

/** Where the pieces of a partition run leave their outline open, to join the next piece. */
export const partitionOpenSides: Record<string, OpenSide[]> = Object.fromEntries(
  Object.entries(open).flatMap(([id, sides]) => [
    [id, sides],
    [id.replace('partition', 'partition-rose'), sides],
  ]),
);
