// The break room: a water cooler, the coffee machine on its counter, a vending machine, a
// kitchenette with a sink and a microwave, and a round table with stools.
import type { PropDef } from '../../../core/types';
import { Canvas, glow, outlined } from '../draw';
import { mug } from './desks';

// A water cooler: a pale blue bottle upside down on a white stand with a blue and a red tap.
function coolerArt(): string {
  const c = new Canvas(16, 31);
  c.rect(6, 1, 4, 1, 'f').rect(5, 2, 6, 9, 'f').rect(10, 2, 1, 9, '9').rect(5, 5, 5, 1, '9').rect(6, 2, 1, 2, '5');
  c.rect(6, 11, 4, 2, '9').rect(9, 11, 1, 2, '8');
  c.rect(3, 13, 10, 1, '5').rect(3, 14, 10, 14, '4').rect(12, 13, 1, 15, '3');
  c.rect(5, 16, 6, 5, '3').rect(6, 17, 1, 2, '9').rect(9, 17, 1, 2, 'y').rect(5, 21, 6, 1, '2');
  c.rect(3, 27, 10, 1, '3').rect(3, 28, 10, 1, '2').rect(4, 29, 2, 1, '2').rect(10, 29, 2, 1, '2');
  return c.text();
}

/** A run of cupboards `w` wide under a white top whose back edge is on row `y`: 18 rows. */
function cupboards(c: Canvas, y: number, w: number, tone: string, shade: string): void {
  c.rect(1, y, w - 2, 5, 'c').rect(w - 2, y, 1, 5, 'b').rect(1, y + 5, w - 2, 1, 'b').rect(1, y + 6, w - 2, 1, 'a');
  c.rect(2, y + 7, w - 4, 10, tone).rect(w - 3, y + 7, 1, 10, shade).rect(2, y + 16, w - 4, 1, shade);
  for (let x = 4; x + 10 < w; x += 15) c.rect(x, y + 8, 10, 7, shade).rect(x + 1, y + 9, 9, 6, tone).px(x + 8, y + 11, '5');
  c.rect(2, y + 17, w - 4, 1, '2');
}

// The coffee machine: a red machine with a lit strip, a cup under its spout, on two
// teal cupboards, with two mugs waiting.
function coffeeArt(): string {
  const c = new Canvas(32, 31);
  cupboards(c, 12, 32, '7', '6');
  c.stamp(`
    .zzzzzzzzzy.
    zzzzzzzzzzyy
    z33q33333zyy
    zzzzzzzzzzyy
    z11111111zyy
    z111cc111zyy
    z111cb111zyy
    z11111111zyy
    zyyyyyyyyyyx
    yyyyyyyyyyxx
    .xxxxxxxxxx.
  `, 3, 3);
  c.stamp(mug('9', '8'), 19, 11);
  c.stamp(mug('*', '+'), 25, 12);
  return c.text();
}

// A vending machine: a red cabinet, a window on four shelves of cans and packets, a
// panel with a coin slot and buttons, and the tray at the foot.
function vendingArt(): string {
  const c = new Canvas(32, 40);
  c.rect(2, 1, 28, 1, 'z').rect(1, 2, 30, 36, 'y').rect(1, 2, 1, 36, 'z').rect(30, 2, 1, 36, 'x').rect(1, 37, 30, 1, 'x');
  c.rect(3, 4, 19, 25, '3').rect(4, 5, 17, 23, 'c');
  const goods = ['9', 'q', '7', 'e', 'z', '*', 'h', '9'];
  [10, 16, 22, 28].forEach((y, n) => {
    for (let i = 0; i < 4; i++) {
      const g = goods[(i + n * 3) % goods.length]!;
      c.rect(5 + i * 4, y - 4, 3, 4, g).px(5 + i * 4, y - 4, '5');
    }
    if (n < 3) c.rect(4, y, 17, 1, '4');
  });
  c.rect(24, 4, 5, 25, '4').rect(28, 4, 1, 25, '3').rect(25, 6, 3, 1, 'q').rect(26, 9, 1, 3, '1');
  for (const y of [14, 16, 18]) c.px(25, y, '2').px(27, y, '2');
  c.rect(4, 31, 17, 4, '1').rect(4, 31, 17, 1, '2').rect(24, 31, 5, 3, '2');
  c.rect(2, 38, 3, 1, '2').rect(27, 38, 3, 1, '2');
  return c.text();
}

// The kitchenette: three sky-blue cupboards under a white top, a microwave, a sink and
// its tap, a kettle and a bowl of fruit.
function kitchenetteArt(): string {
  const c = new Canvas(48, 31);
  cupboards(c, 12, 48, '9', '8');
  c.stamp(`
    .444444444443.
    44444444444433
    41111111143433
    411f1111143q33
    41f11111143433
    41111111143433
    41111111143433
    43333333333332
    .222222222222.
  `, 3, 4);
  c.rect(19, 12, 12, 5, '4').rect(20, 13, 10, 3, '3').rect(20, 13, 10, 1, '2').px(22, 14, 'f').px(23, 14, 'f');
  c.rect(24, 6, 2, 7, '4').rect(25, 6, 1, 7, '3').rect(24, 6, 5, 2, '4').rect(27, 8, 2, 1, '3');
  c.stamp(`
    ..yy.qq..
    .yzyyqqp.
    444444443
    .3333333.
    ..22222..
  `, 34, 9);
  return c.text();
}

// A round break table on a steel pedestal: a white top with a teal rim, a cup on it.
function breakTableArt(): string {
  const c = new Canvas(32, 18);
  c.stamp(`
    ....cccccccccccccccccccccc....
    ..cccccccccccccccccccccccccc..
    .cccccccccccccccccccccccccccb.
    cccccccccccccccccccccccccccccb
    cccccccccccccccccccccccccccccb
    .cccccccccccccccccccccccccbbb.
    .7777777777777777777777777776.
    ...66666666666666666666666....
  `, 1, 1);
  c.rect(14, 9, 4, 6, '3').rect(17, 9, 1, 6, '2').rect(9, 15, 14, 1, '3').rect(8, 16, 16, 1, '2');
  c.stamp(mug('q', 'p'), 19, 2);
  return c.text();
}

// A stool for the break table: a round red cushion on four steel legs.
function breakStoolArt(): string {
  const c = new Canvas(16, 14);
  c.rect(4, 1, 8, 1, 'z').rect(3, 2, 10, 2, 'z').rect(12, 2, 1, 2, 'y').rect(3, 4, 10, 2, 'y').rect(12, 4, 1, 2, 'x').rect(4, 6, 8, 1, 'x');
  c.rect(4, 7, 1, 6, '4').rect(5, 7, 1, 6, '3').rect(10, 7, 1, 6, '3').rect(11, 7, 1, 6, '2');
  return c.text();
}

const front = { front: { dx: 0, dy: 1 } };

/** The break room. */
export const breakProps: Record<string, PropDef> = {
  'water-cooler': { id: 'water-cooler', sprite: outlined(coolerArt()), footprint: { w: 1, h: 1 }, places: front },
  'coffee-counter': {
    id: 'coffee-counter',
    sprite: outlined(coffeeArt()),
    emissive: glow(coffeeArt(), { q: 'r' }),
    footprint: { w: 2, h: 1 },
    lights: [{ dx: 9, dy: -24, radius: 22, slot: 'ochre.2' }],
    places: front,
  },
  'vending-machine': {
    id: 'vending-machine',
    sprite: outlined(vendingArt()),
    emissive: glow(vendingArt(), { c: 'r', q: 'r' }),
    footprint: { w: 2, h: 1 },
    lights: [{ dx: 12, dy: -22, radius: 44, slot: 'ochre.3' }],
    places: front,
  },
  kitchenette: { id: 'kitchenette', sprite: outlined(kitchenetteArt()), footprint: { w: 3, h: 1 }, places: { front: { dx: 1, dy: 1 } } },
  'break-table': { id: 'break-table', sprite: outlined(breakTableArt()), footprint: { w: 2, h: 1 } },
  'break-stool': { id: 'break-stool', sprite: outlined(breakStoolArt()), footprint: { w: 1, h: 1 }, seats: { seat: { x: 8, y: 2, dir: 'down' } } },
};
