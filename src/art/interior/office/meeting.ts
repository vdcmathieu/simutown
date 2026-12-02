// The meeting room and what hangs on an office wall: the long table, a whiteboard, a
// projector screen, a wall screen that glows, a board of notes, blinds, a trophy shelf, a
// fire extinguisher, and a flip chart on its easel. Charts are shapes, never lettering.
import type { PropDef } from '../../../core/types';
import { Canvas, glow, outlined } from '../draw';
import { tableArt } from '../home';
import { mug, papers } from './desks';
import { onWall } from './kit';

// The meeting table: four tiles of wood at table height, with paper, cups and a speaker
// puck in the middle. Sitters on the far side face us; on the near side they sit on
// `swivel-chair-back`s put on the tiles below it.
function meetingTableArt(): string {
  const c = tableArt(4);
  c.stamp(papers, 5, 2);
  c.stamp(papers, 43, 3);
  c.stamp(mug('7', '6'), 16, 2);
  c.stamp(mug('z', 'y'), 52, 2);
  c.rect(28, 3, 8, 2, '2').rect(29, 2, 6, 1, '3').px(31, 3, 'j');
  return c.text();
}

// A whiteboard: a rising line, a pie with one slice taken, three strokes of notes, and
// a tray of markers.
function whiteboardArt(): string {
  const c = new Canvas(32, 32);
  c.rect(2, 5, 28, 19, '4').rect(29, 5, 1, 19, '3').rect(3, 6, 26, 16, 'c');
  c.rect(5, 8, 1, 12, '2').rect(5, 19, 13, 1, '2');
  ([[7, 17], [8, 16], [9, 16], [10, 14], [11, 15], [12, 13], [13, 11], [14, 12], [15, 10], [16, 9]] as const).forEach(([x, y]) => c.rect(x, y, 1, 2, 'y'));
  c.stamp(`
    .9999.
    999qqq
    999qqq
    999999
    999999
    .9999.
  `, 21, 8);
  c.rect(20, 16, 7, 1, '3').rect(20, 18, 5, 1, '3').rect(20, 20, 6, 1, '3');
  c.rect(3, 22, 26, 1, '5').rect(3, 23, 26, 1, '3');
  c.rect(6, 21, 3, 1, 'y').rect(11, 21, 3, 1, '9').rect(16, 21, 3, 1, 'h');
  return c.text();
}

// A projector screen pulled down from its case: five bars of different heights and colours.
function projectorScreenArt(): string {
  const c = new Canvas(32, 32);
  c.rect(1, 4, 30, 2, '4').rect(30, 4, 1, 2, '3').rect(1, 6, 30, 1, '3');
  c.rect(3, 7, 26, 17, 'c').rect(28, 7, 1, 17, 'b').rect(3, 23, 26, 1, 'b');
  c.rect(6, 20, 20, 1, '2');
  ([['9', 4], ['7', 7], ['q', 5], ['z', 10], ['e', 8]] as const).forEach(([tone, h], i) => c.rect(7 + i * 4, 20 - h, 3, h, tone));
  c.rect(3, 24, 26, 1, '3').rect(15, 25, 2, 2, '3');
  return c.text();
}

// A wall screen: a dark frame around a blue picture of three bars and a ring.
function wallScreenArt(): string {
  const c = new Canvas(32, 32);
  c.rect(2, 6, 28, 17, '1').rect(3, 7, 26, 15, '8').rect(3, 7, 26, 1, '9');
  c.rect(6, 15, 3, 5, '7').rect(10, 12, 3, 8, 'q').rect(14, 10, 3, 10, '*');
  c.stamp(`
    .ffff.
    ff88ff
    f8888f
    f8888f
    ff88ff
    .ffff.
  `, 21, 10);
  c.rect(20, 18, 7, 1, 'f').rect(14, 23, 4, 1, '2');
  return c.text();
}
const screenGlow = { '8': '9', '9': 'f', '7': '7', q: 'r', '*': '*', f: '5' };

// A cork board of coloured notes, each a square with a shaded edge, pinned at odd angles.
function notesBoardArt(): string {
  const c = new Canvas(32, 32);
  c.rect(2, 6, 28, 17, 'v').rect(29, 6, 1, 17, 'u').rect(2, 22, 28, 1, 'u').rect(3, 7, 26, 15, 'w');
  const notes: [number, number, string, string][] = [[5, 8, 'q', 'p'], [11, 10, '*', '+'], [17, 8, 'f', '9'], [23, 9, 'c', 'b'], [6, 15, '7', '6'], [13, 16, 'q', 'p'], [20, 15, 'z', 'y']];
  for (const [x, y, tone, shade] of notes) c.rect(x, y, 4, 5, tone).rect(x + 3, y, 1, 5, shade).rect(x, y + 4, 4, 1, shade).px(x + 1, y, '1');
  return c.text();
}

// A wide office window with slatted blinds drawn most of the way down, a cord at the right.
function blindsArt(): string {
  const c = new Canvas(32, 32);
  c.rect(3, 6, 26, 16, '4').rect(28, 6, 1, 16, '3').rect(4, 7, 24, 14, '9').rect(4, 17, 24, 1, '8');
  for (let y = 7; y < 16; y++) c.rect(4, y, 24, 1, y % 2 ? 'c' : 'b');
  c.rect(4, 16, 24, 1, '3').px(8, 19, 'f').px(9, 18, 'f').px(20, 19, 'f');
  c.rect(26, 7, 1, 12, '3').px(26, 19, '2');
  c.rect(2, 22, 28, 1, '5').rect(2, 23, 28, 1, '3');
  return c.text();
}
const nightGlass = { '8': '1', '9': '8', f: '9' };

// A shelf of prizes: a gold cup, a medal on a blue ribbon, a small silver cup, a star.
function trophyShelfArt(): string {
  const c = new Canvas(32, 32);
  c.rect(1, 18, 30, 2, 'w').rect(30, 18, 1, 2, 'v').rect(1, 20, 30, 1, 'v').rect(1, 21, 30, 1, 'u');
  for (const x of [4, 26]) c.rect(x, 22, 2, 2, 'v').px(x, 24, 'u');
  c.stamp(`
    qrqqqqqp
    qrqqqqpp
    .qrqqpp.
    ..qqpp..
    ...qp...
    ...qp...
    ..qqpp..
    .pppppo.
  `, 3, 10);
  c.stamp(`
    99.88
    99.88
    .9.8.
    .qqq.
    qrqqp
    qqqpp
    .ppp.
  `, 13, 11);
  c.stamp(`
    45443
    .443.
    ..4..
    .433.
  `, 20, 14);
  c.stamp(`
    ..q..
    qqrqq
    .qqp.
    .p.p.
  `, 26, 14);
  return c.text();
}

// A fire extinguisher on its bracket: a red cylinder, a dark hose, a pale label band.
function extinguisherArt(): string {
  const c = new Canvas(16, 32);
  c.rect(6, 11, 4, 2, '2').rect(5, 12, 2, 1, '1').rect(10, 12, 2, 4, '1');
  c.rect(5, 14, 6, 1, 'z').rect(4, 15, 8, 11, 'y').rect(4, 15, 2, 11, 'z').rect(10, 15, 2, 11, 'x').rect(5, 26, 6, 1, 'x');
  c.rect(4, 18, 8, 3, 'c').rect(10, 18, 2, 3, 'b');
  return c.text();
}

// A flip chart on a wooden easel: a pad under a red clip, an arrow going up and two lines.
function flipChartArt(): string {
  const c = new Canvas(16, 34);
  c.rect(2, 1, 12, 2, 'z').rect(13, 1, 1, 2, 'y');
  c.rect(2, 3, 12, 15, 'c').rect(13, 3, 1, 15, 'b').rect(2, 17, 12, 1, 'b');
  ([[4, 14], [5, 13], [6, 12], [7, 12], [8, 10], [9, 9], [10, 7]] as const).forEach(([x, y]) => c.rect(x, y, 1, 2, '9'));
  c.rect(9, 6, 3, 1, '9').rect(11, 6, 1, 3, '9').rect(4, 5, 4, 1, '3').rect(4, 7, 3, 1, '3');
  c.rect(1, 18, 14, 1, 'w').rect(1, 19, 14, 1, 'v');
  c.rect(3, 20, 2, 13, 'w').rect(4, 20, 1, 13, 'v').rect(11, 20, 2, 13, 'v').rect(12, 20, 1, 13, 'u').rect(7, 20, 2, 8, 'u');
  return c.text();
}

const seats = Object.fromEntries([0, 1, 2, 3].flatMap((i) => [[`back-${i + 1}`, { x: 8 + i * 16, y: -16 }], [`front-${i + 1}`, { x: 8 + i * 16, y: 11, dir: 'up' as const }]]));

/** The meeting room and the things on an office wall. */
export const meetingProps: Record<string, PropDef> = {
  'meeting-table': { id: 'meeting-table', sprite: outlined(meetingTableArt()), footprint: { w: 4, h: 1 }, seats, places: { head: { dx: -1, dy: 0 }, foot: { dx: 4, dy: 0 } } },
  whiteboard: onWall('whiteboard', whiteboardArt()),
  'projector-screen': onWall('projector-screen', projectorScreenArt()),
  'wall-screen': onWall('wall-screen', wallScreenArt(), { emissive: glow(wallScreenArt(), screenGlow), lights: [{ dx: 16, dy: -18, radius: 40, slot: 'sky.2' }] }),
  'notes-board': onWall('notes-board', notesBoardArt()),
  'window-blinds': onWall('window-blinds', blindsArt(), { emissive: glow(blindsArt(), nightGlass) }),
  'trophy-shelf': onWall('trophy-shelf', trophyShelfArt()),
  'fire-extinguisher': onWall('fire-extinguisher', extinguisherArt()),
  'flip-chart': { id: 'flip-chart', sprite: outlined(flipChartArt()), footprint: { w: 1, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
};
