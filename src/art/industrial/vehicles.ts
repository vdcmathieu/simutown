/**
 * What moves goods about the yard, painted with the kit and seen from the side: a forklift,
 * a lorry four tiles long, and a goods wagon and a tank wagon for the siding.
 */
import { sprite } from '../../core/sprite';
import type { PropDef } from '../../core/types';
import { PAINT, type PaintName, Works } from './kit';

// A rubber tyre and an iron wagon wheel, each with its own ink.
const tyre = sprite(`
  ..0000..
  .011110.
  01122110
  01245210
  01244210
  01122110
  .011110.
  ..0000..
`);
const railWheel = sprite(`
  ..0000..
  .022220.
  02333320
  02354320
  02344320
  02333320
  .022220.
  ..0000..
`);

/**
 * A forklift facing right: mast and forks in front, a painted body under an overhead guard.
 * The cab is open, so the yard shows through it until a driver sits there.
 */
export function forklift(id: string, paint: PaintName): PropDef {
  const t = PAINT[paint];
  const k = new Works(2, 32);
  // the mast, the carriage that rides on it and the two long forks, low over the ground
  k.rect('steel.2', 18, 1, 4, 28);
  k.rect('steel.3', 18, 1, 1, 28);
  k.rect('steel.1', 21, 1, 1, 28);
  k.rect('steel.2', 22, 15, 2, 14);
  k.rect('steel.3', 22, 15, 1, 12);
  k.rect('steel.2', 22, 27, 9, 2);
  k.rect('steel.3', 22, 27, 9, 1);
  // the overhead guard on two posts, a low seat back and the steering wheel
  k.rect('steel.2', 3, 2, 15, 2);
  k.rect('steel.3', 3, 2, 15, 1);
  k.rect('steel.2', 3, 4, 2, 12);
  k.rect('steel.2', 16, 4, 2, 12);
  k.rect('brick.1', 5, 11, 2, 5);
  k.rect('steel.1', 13, 12, 3, 1);
  k.rect('steel.2', 14, 13, 1, 3);
  // the body, heavy at the back
  k.rect(t.base, 2, 16, 16, 10);
  k.rect(t.light, 2, 16, 16, 2);
  k.rect(t.shade, 2, 24, 16, 2);
  k.rect(t.shade, 16, 18, 2, 8);
  k.rect('steel.1', 3, 20, 3, 3);
  k.put(tyre, 1, 23);
  k.put(tyre, 10, 23);
  return k.finish(id, {
    footprint: { w: 2, h: 1 },
    places: { side: { dx: 0, dy: 1 } },
    // the driver's feet are 8 pixels behind the base line: the body hides the legs and the head shows in the cab
    seats: { seat: { x: 10, y: -8, dir: 'right' } },
    castHeight: 14,
  });
}

/** A lorry facing right: a pale box body with a stripe behind a painted cab. */
export function lorry(id: string, paint: PaintName): PropDef {
  const t = PAINT[paint];
  const k = new Works(4, 33);
  // the chassis
  k.rect('steel.2', 3, 24, 58, 3);
  // the box body: a lid that reads by the shade line under it, then the side with a stripe
  k.rect('cream.2', 1, 2, 44, 22);
  k.rect('cream.0', 1, 5, 44, 1);
  k.rect('cream.1', 43, 6, 2, 18);
  for (let x = 11; x < 43; x += 11) k.rect('cream.1', x, 7, 1, 16);
  k.rect(t.base, 1, 13, 44, 4);
  k.rect(t.shade, 1, 16, 44, 1);
  k.ink(45, 2, 1, 23);
  // the cab
  k.rect(t.base, 46, 8, 16, 16);
  k.rect(t.light, 46, 8, 16, 2);
  k.rect(t.shade, 46, 22, 16, 2);
  k.rect(t.shade, 51, 10, 1, 12);
  k.rect('sky.1', 53, 11, 8, 6);
  k.rect('sky.0', 53, 11, 8, 1);
  k.dot('sky.2', 55, 14);
  k.dot('sky.2', 56, 13);
  k.rect('ochre.3', 61, 19, 1, 3);
  k.rect('steel.4', 58, 24, 5, 3);
  k.put(tyre, 6, 24);
  k.put(tyre, 15, 24);
  k.put(tyre, 49, 24);
  return k.finish(id, { footprint: { w: 4, h: 1 }, places: { cab: { dx: 3, dy: 1 }, back: { dx: -1, dy: 0 } }, castHeight: 22 });
}

// A wagon is drawn 4 pixels above its base line, so its wheels stand on the lower rail of a `rail-bed` tile.
const WAGON_H = 35;

/** The underframe of a wagon: a sole bar, buffers at both ends and four iron wheels. */
function underframe(k: Works): void {
  const y = k.H - 13;
  // the wheels first: the sole bar hides their top two rows
  for (const x of [5, 14, 26, 35]) k.put(railWheel, x, y + 1);
  k.rect('steel.2', 3, y, 42, 3);
  k.rect('steel.3', 3, y, 42, 1);
  k.rect('steel.3', 1, y, 2, 3);
  k.rect('steel.3', 45, y, 2, 3);
}

/**
 * A goods wagon: a plank van under a curved iron roof, with a painted sliding door.
 * `load` is the tile behind the door, where the van hides a loader to the shoulders;
 * `side` is on the same side, past the wagon's right end, where the loader stays in view.
 */
export function goodsWagon(id: string, doorPaint: PaintName): PropDef {
  const t = PAINT[doorPaint];
  const k = new Works(3, WAGON_H);
  k.rect('wood.1', 3, 6, 42, 16);
  for (let x = 8; x < 45; x += 5) k.rect('wood.0', x, 7, 1, 15);
  k.rect('wood.2', 3, 6, 2, 16);
  k.rect('wood.0', 43, 6, 2, 16);
  // the sliding door: painted boards with two battens, hung from an iron rail
  k.ink(17, 8, 14, 14);
  k.rect(t.base, 18, 9, 12, 13);
  k.rect(t.light, 18, 9, 12, 1);
  k.rect(t.shade, 18, 12, 12, 2);
  k.rect(t.shade, 18, 18, 12, 2);
  k.rect('steel.1', 28, 15, 1, 2);
  k.rect('steel.3', 12, 6, 26, 1);
  k.rect('steel.2', 12, 7, 26, 1);
  // the roof
  k.ink(1, 5, 46, 1);
  k.rect('steel.3', 2, 2, 44, 3);
  k.rect('steel.4', 4, 1, 40, 2);
  k.rect('steel.5', 6, 1, 12, 1);
  underframe(k);
  return k.finish(id, { footprint: { w: 3, h: 1 }, places: { load: { dx: 1, dy: -1 }, side: { dx: 3, dy: -1 } }, castHeight: 22 });
}

/** A tank wagon: a painted drum with a white band and a filler dome. */
export function tankWagon(id: string, paint: PaintName): PropDef {
  const t = PAINT[paint];
  const k = new Works(3, WAGON_H);
  k.rect('steel.3', 21, 2, 6, 4);
  k.rect('steel.4', 21, 2, 6, 1);
  k.ellipse(t.base, 2, 5, 14, 17);
  k.ellipse(t.base, 32, 5, 14, 17);
  k.rect(t.base, 9, 5, 30, 17);
  k.tint(t.base, t.light, 2, 6, 44, 3);
  k.tint(t.base, t.shade, 2, 17, 44, 5);
  k.rect('steel.5', 22, 5, 4, 12);
  k.rect('steel.4', 22, 17, 4, 5);
  underframe(k);
  return k.finish(id, { footprint: { w: 3, h: 1 }, castHeight: 20 });
}
