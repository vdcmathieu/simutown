// The barn and the stable: a stall gate, a heap of hay with a pitchfork in it, a manger
// full of hay, a saddle on its rack, and a keg lying on a stand.
import type { PropDef } from '../../core/types';
import { Canvas, outlined, WOOD } from './draw';

// A stall gate, waist-high: two posts, upright boards under a top rail, a brace, a latch.
function stallGateArt(): string {
  const c = new Canvas(16, 20);
  c.rect(3, 4, 10, 13, 'w').rect(3, 4, 10, 1, 'w').rect(3, 5, 10, 1, 'v').rect(3, 15, 10, 1, 'v').rect(3, 16, 10, 1, 'u');
  for (const x of [5, 8, 11]) c.rect(x, 6, 1, 9, 'v');
  for (let i = 0; i < 9; i++) c.px(3 + i, 14 - i, 'u').px(4 + i, 14 - i, 'u');
  c.rect(1, 1, 2, 18, 'w').rect(2, 2, 1, 17, 'v').rect(13, 1, 2, 18, 'v').rect(14, 2, 1, 17, 'u');
  c.rect(11, 9, 2, 2, '2');
  return c.text();
}

// A loose heap of hay, knee to waist high, with a pitchfork stuck in it.
function hayHeapArt(): string {
  const c = new Canvas(32, 24);
  // the fork first, so the hay covers the foot of its tines
  c.rect(23, 2, 2, 8, 'v').rect(24, 2, 1, 8, 'u').rect(21, 1, 6, 2, 'v').rect(21, 1, 6, 1, 'w');
  c.rect(20, 10, 8, 1, '2').rect(20, 11, 1, 5, '2').rect(23, 11, 2, 5, '2').rect(27, 11, 1, 5, '2');
  const tops = [14, 12, 10, 9, 8, 7, 7, 6, 6, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 11, 11, 12, 13, 14, 15, 16, 18, 20];
  tops.forEach((top, i) => {
    const x = i + 1;
    c.rect(x, top, 1, 22 - top, 'q').px(x, 21, 'p');
    if (i < 14) c.px(x, top, 'r');
    if (i > 21) c.rect(x, Math.max(top, 17), 1, 22 - Math.max(top, 17), 'p');
  });
  // stalks: pale ones where the light falls, deeper ones in the shade
  for (const [x, y, len] of [[5, 11, 4], [9, 8, 5], [3, 16, 5], [12, 13, 4], [8, 18, 4]] as const) for (let i = 0; i < len; i++) c.px(x + i, y - (i >> 1), 'r');
  for (const [x, y, len] of [[15, 16, 5], [18, 12, 4], [20, 18, 5], [13, 19, 4], [24, 17, 3]] as const) for (let i = 0; i < len; i++) c.px(x + i, y + (i >> 1), 'p');
  return c.text();
}

// A manger: a long wooden trough on short legs, heaped with hay.
function mangerArt(): string {
  const c = new Canvas(32, 20);
  c.box(1, 6, 30, 3, 8, WOOD);
  c.rect(2, 12, 28, 1, 'u').rect(10, 9, 1, 3, 'u').rect(21, 13, 1, 3, 'u');
  c.rect(2, 17, 3, 2, 'v').rect(27, 17, 3, 2, 'u');
  // the hay: a low mound over the rim, a few stalks hanging over the front
  const tops = [5, 4, 3, 3, 2, 2, 3, 2, 2, 1, 1, 2, 2, 1, 2, 2, 3, 2, 2, 3, 3, 2, 3, 4, 4, 5];
  tops.forEach((top, i) => c.rect(3 + i, top, 1, 8 - top, 'q').px(3 + i, top, i < 15 ? 'r' : 'q').px(3 + i, 7, 'p'));
  c.rect(6, 8, 1, 2, 'q').rect(13, 8, 1, 3, 'q').rect(14, 8, 1, 1, 'q').rect(23, 8, 1, 2, 'q');
  for (const [x, y] of [[8, 5], [16, 4], [21, 5]] as const) c.px(x, y, 'p').px(x + 1, y, 'p');
  return c.text();
}

// A saddle on its rack, seen from the side: a low cantle at the left, a higher pommel at
// the right and a seat that dips between them, over a teal blanket that hangs down both
// sides of the trestle; the flap and an iron stirrup hang in front of the blanket.
const saddleRackArt = `
  ................
  ...........zz...
  ...........yyx..
  ..zzz......yyx..
  ..yyyz.....yyx..
  ..yyyyzzzzzyyx..
  ..xyyyyyyyyyyx..
  .7777yyyyyx7776.
  .7777yyyyyx7776.
  .7777yyyyyx7776.
  .77777xxxx77776.
  .66666632666666.
  ...wv.3..2.vu...
  ...wv.3222.vu...
  ..wv........vu..
  ..wv........vu..
  .wwv........vuu.
  .wv..........vu.
  ................
`;

// A keg lying on a stand, its head to the room: staves, an iron hoop, a brass tap.
function kegStandArt(): string {
  const c = new Canvas(16, 23);
  c.rect(1, 15, 14, 2, 'v').rect(1, 15, 14, 1, 'w').rect(2, 17, 2, 5, 'v').rect(2, 17, 1, 5, 'w').rect(12, 17, 2, 5, 'u').rect(12, 17, 1, 5, 'v');
  c.stamp(`
    ....333333....
    ..33wwwwww22..
    .3wwwwwwwwww2.
    .3wwvwwwwvww2.
    3wwwvwwwwvwwv2
    3wwwvwwwwvwwv2
    3wwwvwwwwvwwv2
    3wwwvwwwwvwvv2
    3wwwvwwwwvwvv2
    3wwwvwqqwvvvv2
    .3wwvwqpwvvv2.
    .3wwwwqpvvvv2.
    ..22vvqpvv22..
    ....22qp22....
  `, 1, 1);
  c.rect(6, 15, 4, 1, 'q').rect(9, 15, 1, 1, 'p');
  return c.text();
}

/** The barn and the stable. */
export const barnProps: Record<string, PropDef> = {
  'stable-gate': { id: 'stable-gate', sprite: outlined(stallGateArt()), footprint: { w: 1, h: 1 } },
  // loose hay on the barn floor; the stack that stands in a yard is the farm pack's `haystack`
  'hay-heap': { id: 'hay-heap', sprite: outlined(hayHeapArt()), footprint: { w: 2, h: 1 } },
  manger: { id: 'manger', sprite: outlined(mangerArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  'saddle-rack': { id: 'saddle-rack', sprite: outlined(saddleRackArt), footprint: { w: 1, h: 1 } },
  'keg-stand': { id: 'keg-stand', sprite: outlined(kegStandArt()), footprint: { w: 1, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
};
