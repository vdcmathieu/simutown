// The reception lobby: the reception desk, a row of waiting chairs, the lift doors with
// their lit indicator, and a tall office plant in a white or a yellow pot.
import type { PropDef } from '../../../core/types';
import { Canvas, glow, outlined } from '../draw';
import { counterPlaces } from '../shops';
import { screenBack } from './desks';
import { onWall } from './kit';

// The reception desk: three tiles, a white top over a blue front with a pale stripe and
// a round yellow sign (a shape, no lettering); a screen seen from behind, a brass bell and
// a vase with a flower stand on it, clear of the middle where the receptionist's feet show.
function receptionArt(): string {
  const c = new Canvas(48, 29);
  c.rect(1, 10, 46, 5, 'c').rect(46, 10, 1, 5, 'b').rect(1, 15, 46, 1, 'b').rect(1, 16, 46, 1, 'a');
  c.rect(2, 17, 44, 10, '9').rect(45, 17, 1, 10, '8').rect(2, 19, 43, 2, 'f').rect(2, 26, 44, 1, '8');
  c.stamp(`
    .qqqq.
    qrqqqp
    qqqqqp
    qqqqpp
    qqqppp
    .pppp.
  `, 21, 19);
  c.rect(2, 27, 44, 1, '2');
  c.stamp(screenBack, 4, 4);
  c.stamp(`
    .q.
    qrqp
    qqpp
    3333
  `, 31, 9);
  c.stamp(`
    .*+..
    **+h.
    .hh..
    .h...
    f99..
    f998.
    f998.
    .98..
  `, 39, 5);
  return c.text();
}

// Two waiting chairs on one steel beam: teal shells with rounded backs, seen from the front.
function waitingArt(): string {
  const c = new Canvas(32, 22);
  for (const x of [2, 18]) {
    c.rect(x + 1, 1, 10, 1, '7').rect(x, 2, 12, 6, '7').rect(x + 10, 2, 2, 6, '6').rect(x, 7, 12, 1, '6').rect(x, 8, 12, 1, '0');
    c.rect(x, 9, 12, 4, '7').rect(x + 11, 9, 1, 4, '6').rect(x, 13, 12, 2, '6');
  }
  c.rect(1, 15, 30, 1, '4').rect(1, 16, 30, 1, '3');
  c.rect(3, 17, 2, 4, '3').rect(4, 17, 1, 4, '2').rect(15, 17, 2, 4, '3').rect(16, 17, 1, 4, '2').rect(27, 17, 2, 4, '3').rect(28, 17, 1, 4, '2');
  return c.text();
}

// The lift: two steel leaves in a frame, a dark strip above them with a lit arrow and
// floor dots, and a call button on the right post.
function liftArt(): string {
  const c = new Canvas(32, 32);
  c.rect(2, 2, 28, 29, '3').rect(29, 2, 1, 29, '2').rect(2, 2, 28, 1, '4');
  c.rect(4, 4, 24, 4, '1');
  c.stamp(`
    ..q..
    .qqq.
    qqqqq
  `, 7, 4);
  for (const x of [15, 18, 21]) c.px(x, 6, '3');
  c.px(24, 6, 'q');
  c.rect(4, 9, 24, 22, '4').rect(15, 9, 1, 22, '3').rect(16, 9, 1, 22, '2').rect(4, 9, 24, 1, '3');
  c.rect(6, 12, 1, 12, '5').rect(19, 12, 1, 12, '5');
  c.rect(4, 30, 24, 1, '3');
  c.px(28, 17, '1').px(28, 18, 'q').px(28, 19, '1');
  return c.text();
}

// A small indoor tree: three lobes of leaf over a thin trunk, in a tall pot with a teal band.
const plantArt = `
  ................
  ......jhhh......
  ....jjhhhhh.....
  ...jhhhhhhhh....
  ...hhhhhhhhhg...
  ...hhhhhhhhgg.h.
  .jhhghhhhgggjhh.
  .hhhhgggggjhhhh.
  .jhhhhhgjhhhhhg.
  .hhhhhhgghhhhgg.
  .hhhhhgg.hhhggg.
  .hhhggg.v.gggg..
  ..gggg..vu......
  ...jhhh.vu......
  ..jhhhhgvu......
  ..hhhhggvu......
  ...gggg.vu......
  ........vu......
  ........vu......
  ...cccccccccb...
  ...ccccccccbb...
  ...aaaaaaaaaa...
  ....cccccccb....
  ....77777776....
  ....cccccccb....
  ....cccccccb....
  ....cccccccb....
  .....cccccb.....
  .....bbbbba.....
  ................
`;
// the same tree in a yellow pot with a white band
const yellowPlantArt = plantArt.replaceAll('c', 'q').replaceAll('b', 'p').replaceAll('a', 'p').replaceAll('7', 'c').replaceAll('6', 'b');

const lift: PropDef = onWall('lift-doors', liftArt(), {
  emissive: glow(liftArt(), { q: 'r' }),
  lights: [{ dx: 10, dy: -26, radius: 16, slot: 'ochre.2', ground: false }],
  places: { front: { dx: 0, dy: 1 } },
});
const plant: PropDef = { id: 'office-plant', sprite: outlined(plantArt), footprint: { w: 1, h: 1 } };

/** The lobby. */
export const lobbyProps: Record<string, PropDef> = {
  'reception-desk': { id: 'reception-desk', sprite: outlined(receptionArt()), footprint: { w: 3, h: 1 }, places: counterPlaces },
  'waiting-chairs': {
    id: 'waiting-chairs',
    sprite: outlined(waitingArt()),
    footprint: { w: 2, h: 1 },
    seats: { left: { x: 8, y: 0, dir: 'down' }, right: { x: 24, y: 0, dir: 'down' } },
  },
  'lift-doors': lift,
  'office-plant': plant,
  'office-plant-yellow': { ...plant, id: 'office-plant-yellow', sprite: outlined(yellowPlantArt) },
};
