// Where an office keeps things: a yellow filing cabinet, a tall cupboard of binders, the
// copier with its blinking light, a mail trolley, and for the works a row of lockers, a
// tall rack of boxes and a stack of boxes on a pallet.
import type { PropDef } from '../../../core/types';
import { Canvas, glow, outlined } from '../draw';

// A filing cabinet of three drawers, painted yellow, with steel handles and white labels.
function filingArt(): string {
  const c = new Canvas(16, 27);
  c.rect(2, 1, 12, 3, 'r').rect(13, 1, 1, 3, 'q');
  c.rect(2, 4, 12, 21, 'q').rect(13, 4, 1, 21, 'p').rect(2, 24, 12, 1, 'p');
  for (const y of [4, 11, 18]) {
    c.rect(2, y, 11, 1, 'p');
    c.rect(4, y + 2, 3, 2, 'c').rect(9, y + 3, 3, 1, '3');
  }
  c.rect(2, 25, 12, 1, '2');
  return c.text();
}

/** Binder spines as light and shade: red, teal, yellow, blue, plum, rose. */
const BINDERS = [['z', 'y'], ['7', '6'], ['q', 'p'], ['9', '8'], ['e', 'd'], ['*', '+']] as const;

// A tall steel cupboard with its doors slid open on three shelves of binders: fat
// spines 3 wide with a white label, and a gap or a leaning one on each shelf.
function binderCupboardArt(): string {
  const c = new Canvas(32, 39);
  c.rect(2, 1, 28, 1, '5').rect(1, 2, 30, 2, '4').rect(30, 2, 1, 2, '3').rect(1, 4, 30, 1, '3');
  c.rect(1, 5, 30, 31, '4').rect(30, 5, 1, 31, '3').rect(3, 5, 26, 30, '3');
  [14, 24, 34].forEach((y, n) => {
    c.rect(3, y - 9, 26, 1, '2');
    let x = 4;
    for (let i = 0; i < 7; i++) {
      const [light, shade] = BINDERS[(i + n * 2) % BINDERS.length]!;
      if ((i + n) % 5 === 3) {
        x += 2;
        continue;
      }
      c.rect(x, y - 7, 3, 7, light).rect(x + 2, y - 7, 1, 7, shade).rect(x, y - 5, 2, 2, 'c');
      x += 4;
    }
    c.rect(3, y, 26, 1, '5').rect(3, y + 1, 26, 1, '2');
  });
  c.rect(1, 36, 30, 1, '2').rect(2, 37, 3, 1, '2').rect(27, 37, 3, 1, '2');
  return c.text();
}

// The copier: a lid, a dark strip of buttons with one green light, a slot with a sheet
// coming out, two paper drawers. `lit` is the light; it blinks.
function copierArt(lit: boolean): string {
  const c = new Canvas(16, 27);
  c.rect(2, 1, 12, 1, '5').rect(2, 2, 12, 2, '4').rect(13, 1, 1, 3, '3');
  c.rect(2, 4, 12, 3, '2').px(4, 5, '5').px(6, 5, '5').rect(10, 5, 2, 1, lit ? 'j' : 'g');
  c.rect(1, 7, 14, 16, '4').rect(14, 7, 1, 16, '3').rect(1, 7, 14, 1, '5');
  c.rect(3, 9, 10, 1, '1').rect(4, 10, 8, 2, 'c').rect(11, 10, 1, 2, 'b');
  for (const y of [14, 18]) c.rect(2, y, 12, 1, '3').rect(6, y + 2, 4, 1, '2');
  c.rect(1, 23, 14, 1, '3').rect(1, 24, 14, 1, '2').rect(2, 25, 2, 1, '1').rect(12, 25, 2, 1, '1');
  return c.text();
}

// A mail trolley: a blue bin of parcels and envelopes on a steel frame with a push bar.
function trolleyArt(): string {
  const c = new Canvas(16, 24);
  c.rect(1, 3, 2, 14, '3').rect(1, 3, 4, 2, '4');
  c.stamp(`
    ..wwwv.555..
    .wwywv5y554.
    .vvyvv44443.
  `, 3, 5);
  c.rect(3, 8, 12, 9, '9').rect(14, 8, 1, 9, '8').rect(3, 8, 12, 1, 'f').rect(3, 16, 12, 1, '8');
  c.rect(5, 11, 8, 3, 'c').rect(12, 11, 1, 3, 'b');
  c.rect(4, 17, 2, 3, '3').rect(12, 17, 2, 3, '2').rect(3, 20, 12, 1, '3');
  c.rect(3, 21, 3, 2, '1').rect(11, 21, 3, 2, '1');
  return c.text();
}

// A row of four lockers, each door its own colour, with vent slots and a steel handle.
function lockersArt(): string {
  const c = new Canvas(32, 39);
  c.rect(2, 1, 28, 1, '5').rect(1, 2, 30, 2, '4').rect(30, 2, 1, 2, '3');
  c.rect(1, 4, 30, 32, '3');
  ([['9', '8'], ['q', 'p'], ['z', 'y'], ['7', '6']] as const).forEach(([tone, shade], i) => {
    const x = 2 + i * 7;
    c.rect(x, 5, 6, 30, tone).rect(x + 5, 5, 1, 30, shade).rect(x, 34, 6, 1, shade);
    c.rect(x + 1, 8, 4, 1, shade).rect(x + 1, 10, 4, 1, shade).rect(x + 4, 19, 1, 3, '4');
  });
  c.rect(1, 36, 30, 1, '2').rect(2, 37, 3, 1, '2').rect(27, 37, 3, 1, '2');
  return c.text();
}

/** A cardboard box: a pale lid, a brown face with a strip of tape. */
function box(c: Canvas, x: number, y: number, w: number, h: number): void {
  c.rect(x, y, w, 2, 'a').rect(x, y + 2, w, h - 2, 'w').rect(x + w - 1, y + 2, 1, h - 2, 'v').rect(x, y + h - 1, w, 1, 'v');
  c.rect(x + (w >> 1) - 1, y, 2, 4, 'c');
}

// A tall steel rack: two uprights, three shelves of boxes and coloured crates.
function rackArt(): string {
  const c = new Canvas(32, 40);
  c.rect(1, 1, 3, 37, '4').rect(3, 1, 1, 37, '3').rect(28, 1, 3, 37, '3').rect(30, 1, 1, 37, '2');
  c.rect(4, 2, 24, 35, '3');
  [12, 24, 36].forEach((y, n) => {
    if (n === 0) (box(c, 5, y - 8, 9, 8), box(c, 16, y - 6, 10, 6));
    if (n === 1) (box(c, 5, y - 6, 7, 6), c.rect(14, y - 8, 12, 8, '7').rect(25, y - 8, 1, 8, '6').rect(14, y - 8, 12, 2, 'c'));
    if (n === 2) (c.rect(5, y - 7, 10, 7, 'z').rect(14, y - 7, 1, 7, 'y').rect(5, y - 7, 10, 2, 'c'), box(c, 17, y - 9, 10, 9));
    c.rect(1, y, 30, 1, '4').rect(1, y + 1, 30, 1, '3');
  });
  c.rect(1, 38, 3, 1, '2').rect(28, 38, 3, 1, '2');
  return c.text();
}

// Boxes on a pallet: two below, one on top a little to the left, on three wooden slats.
function palletArt(): string {
  const c = new Canvas(32, 28);
  box(c, 7, 2, 13, 10);
  box(c, 3, 11, 13, 11);
  box(c, 16, 12, 13, 10);
  c.rect(16, 13, 1, 9, '0');
  c.rect(1, 22, 30, 2, 'w').rect(30, 22, 1, 2, 'v').rect(1, 24, 30, 1, 'u');
  for (const x of [2, 14, 26]) c.rect(x, 25, 4, 2, 'v').rect(x + 3, 25, 1, 2, 'u');
  return c.text();
}

const front = { front: { dx: 0, dy: 1 } };
const copierFrames = [true, false].map((lit) => outlined(copierArt(lit)));

/** Cabinets, the copier, the mail trolley, lockers, the rack and the pallet. */
export const storageProps: Record<string, PropDef> = {
  'filing-cabinet': { id: 'filing-cabinet', sprite: outlined(filingArt()), footprint: { w: 1, h: 1 }, places: front },
  'binder-cupboard': { id: 'binder-cupboard', sprite: outlined(binderCupboardArt()), footprint: { w: 2, h: 1 }, places: front },
  copier: {
    id: 'copier',
    sprite: copierFrames[0]!,
    anim: { frames: copierFrames, fps: 1 },
    emissive: glow(copierArt(true), { j: 'j' }),
    footprint: { w: 1, h: 1 },
    places: front,
  },
  'mail-trolley': { id: 'mail-trolley', sprite: outlined(trolleyArt()), footprint: { w: 1, h: 1 } },
  lockers: { id: 'lockers', sprite: outlined(lockersArt()), footprint: { w: 2, h: 1 }, places: front },
  'storage-rack': { id: 'storage-rack', sprite: outlined(rackArt()), footprint: { w: 2, h: 1 }, places: front },
  'pallet-boxes': { id: 'pallet-boxes', sprite: outlined(palletArt()), footprint: { w: 2, h: 1 } },
};
