// The kitchen: an iron range with a fire behind its door, a stone sink on a cupboard, and
// a dresser of plates.
import type { PropDef } from '../../core/types';
import { Canvas, glow, outlined } from './draw';
import { shelfCase } from './home';

// The range: cast iron (the one dark material), a stovepipe, two doors with brass
// handles, embers behind the grate of the left one, a teal kettle on the hob.
function stoveArt(): string {
  const c = new Canvas(32, 38);
  // the pipe, with a collar
  c.rect(22, 1, 5, 13, '2').rect(22, 1, 1, 13, '3').rect(26, 1, 1, 13, '1').rect(21, 6, 7, 2, '2').rect(21, 6, 7, 1, '3').rect(27, 6, 1, 2, '1');
  // the hob: a top plane with two rings
  c.rect(1, 13, 30, 5, '3').rect(30, 13, 1, 5, '2');
  c.rect(4, 14, 8, 1, '2').rect(3, 15, 1, 1, '2').rect(12, 15, 1, 1, '2').rect(4, 16, 8, 1, '2');
  c.rect(15, 15, 5, 1, '2').rect(15, 16, 5, 1, '2');
  // the body
  c.rect(1, 18, 30, 16, '2').rect(30, 18, 1, 16, '1').rect(1, 18, 30, 1, '1').rect(1, 33, 30, 1, '1');
  // the fire door: a grate over the embers
  c.rect(3, 20, 12, 11, '1').rect(4, 21, 10, 9, '2').rect(5, 22, 8, 5, 'o');
  c.stamp(`
    .p..q.p.
    pqp.pqqp
    qrqpqrrq
  `, 5, 24);
  for (const x of [7, 10]) c.rect(x, 22, 1, 5, '1');
  c.rect(7, 28, 4, 1, 'q').px(10, 28, 'p');
  // the oven door
  c.rect(17, 20, 12, 11, '1').rect(18, 21, 10, 9, '2').rect(18, 21, 10, 1, '3').rect(18, 21, 1, 9, '3');
  c.rect(21, 23, 4, 1, 'q').px(24, 23, 'p');
  c.rect(2, 34, 3, 3, '1').rect(27, 34, 3, 3, '1');
  // the kettle, on the left ring
  c.stamp(`
    ...66....
    ..6..6...
    ..7777...
    .777777.7
    7757777677
    7777777667
    .7777766..
  `, 3, 8);
  return c.text();
}
/** The embers only: the stove's art with everything but the grate's window blanked. */
const stoveFire = stoveArt().split('\n').map((r, y) => (y >= 22 && y < 27 ? `${'.'.repeat(5)}${r.slice(5, 13)}${'.'.repeat(r.length - 13)}` : '.'.repeat(r.length))).join('\n');

// A deep white sink on a teal cupboard, with a tall curved tap and a splash of water.
function sinkArt(): string {
  const c = new Canvas(16, 31);
  // the tap: up from the back of the sink, over and down
  c.rect(10, 2, 2, 8, '3').rect(11, 2, 1, 8, '2').rect(5, 2, 6, 2, '3').rect(5, 3, 6, 1, '2').rect(5, 4, 2, 2, '3').rect(6, 4, 1, 2, '2');
  c.px(9, 8, 'y').px(12, 8, 'y');
  // the basin: a white rim, water inside, a white apron
  c.rect(1, 9, 14, 6, '5').rect(14, 9, 1, 6, '4');
  c.rect(3, 10, 10, 4, 'f').rect(3, 10, 10, 1, '9').rect(3, 10, 1, 4, '9').px(6, 12, '5').px(7, 12, '5');
  c.rect(1, 15, 14, 4, '5').rect(14, 15, 1, 4, '4').rect(1, 18, 14, 1, '4').rect(1, 15, 14, 1, '4');
  // the cupboard under it
  c.rect(2, 19, 12, 9, '7').rect(13, 19, 1, 9, '6').rect(2, 27, 12, 1, '6');
  c.rect(3, 20, 10, 7, '6').rect(4, 21, 9, 6, '7').px(11, 23, 'q');
  c.rect(2, 28, 2, 2, 'v').rect(12, 28, 2, 2, 'u');
  return c.text();
}

const plate = `
  ..ccc..
  .c5ccb.
  cc5cccb
  ccccccb
  cccccbb
  .cccbb.
  ..bbb..
`;
const bluePlate = `
  ..ccc..
  .c999b.
  c9ccc9b
  c9c5c9b
  c9ccc9b
  .c999b.
  ..bbb..
`;
const cup = `
  7776.
  77766
  7776.
`;

// A dresser: plates stood on edge on two shelves, cups, a jug and a stack of bowls below.
const dresserArt = shelfCase((c, floor, n) => {
  if (n === 0) [4, 12, 20].forEach((x, i) => c.stamp(i === 1 ? bluePlate : plate, x, floor - 6));
  if (n === 1) [5, 13, 21].forEach((x, i) => c.stamp(i === 1 ? plate : bluePlate, x, floor - 6));
  if (n === 2) {
    c.stamp(cup, 4, floor - 2).stamp(cup, 10, floor - 2);
    // a red jug
    c.stamp(`
      .zz.y
      zzzyy
      zzzy.
      zzzy.
      yyyx.
    `, 16, floor - 4);
    // a stack of bowls
    c.stamp(`
      555554
      .5554.
      555554
      .5554.
    `, 22, floor - 3);
  }
});

/** The kitchen. */
export const kitchenProps: Record<string, PropDef> = {
  'kitchen-stove': {
    id: 'kitchen-stove',
    sprite: outlined(stoveArt()),
    emissive: glow(stoveFire, { o: 'p', p: 'q', q: 'r', r: 'r' }),
    footprint: { w: 2, h: 1 },
    lights: [{ dx: 9, dy: -13, radius: 46, slot: 'ochre.1', flicker: 0.25 }],
    places: { front: { dx: 0, dy: 1 } },
  },
  'kitchen-sink': { id: 'kitchen-sink', sprite: outlined(sinkArt()), footprint: { w: 1, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  'plate-dresser': { id: 'plate-dresser', sprite: outlined(dresserArt), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
};
