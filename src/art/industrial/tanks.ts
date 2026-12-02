/**
 * The round things of a works, painted with the kit: a storage tank three tiles wide and a
 * water tower on iron legs.
 */
import type { PropDef } from '../../core/types';
import { PAINT, type PaintName, Works } from './kit';

/**
 * A storage tank: an upright drum 46 pixels across. We look down on its lid, a pale
 * ellipse with a hatch, and its hoops sag with the curve of the wall. A feed pipe with a
 * red valve runs down its front.
 */
export function storageTank(id: string, paint: PaintName): PropDef {
  const t = PAINT[paint];
  const k = new Works(3, 62);
  const [x, w, lid] = [1, 46, 15];
  const foot = k.H - 2; // last coloured row
  // the wall: a box between two ellipses
  k.ellipse(t.base, x, foot - 9, w, 10);
  k.rect(t.base, x, 8, w, foot - 12);
  k.tint(t.base, t.light, x + 2, 0, 5, k.H);
  k.tint(t.base, t.shade, x + w - 9, 0, 9, k.H);
  // two hoops that sag in the middle
  for (const hy of [24, 40]) {
    for (let px = 0; px < w; px++) {
      const sag = Math.round(4 * Math.sqrt(Math.max(0, 1 - ((px + 0.5 - w / 2) / (w / 2)) ** 2)));
      k.dot(px > w - 10 ? 'steel.1' : 'steel.2', x + px, hy + sag);
    }
  }
  // the lid, lit, with its rim in shade and a hatch
  k.ellipse(t.shade, x, 1, w, lid + 1);
  k.ellipse(t.light, x, 1, w, lid);
  k.ellipse('steel.3', x + 12, 5, 9, 5);
  k.ellipse('steel.4', x + 12, 5, 9, 4);
  // the feed pipe and its valve
  k.ink(x + 29, 13, 5, foot - 12);
  k.rect('steel.4', x + 30, 14, 3, foot - 13);
  k.rect('steel.3', x + 32, 14, 1, foot - 13);
  k.ink(x + 27, 44, 9, 7);
  k.rect('brick.1', x + 28, 45, 7, 5);
  k.rect('brick.2', x + 28, 45, 7, 1);
  k.rect('brick.0', x + 28, 49, 7, 1);
  return k.finish(id, { footprint: { w: 3, h: 2 }, places: { valve: { dx: 2, dy: 1 } }, castHeight: 44 });
}

/**
 * A water tower: a blue tank under a red cap, on four iron legs with cross braces and a
 * down pipe. Two tiles wide and four and a half tall; it stands on one row of tiles.
 */
export function waterTower(id: string): PropDef {
  const k = new Works(2, 78);
  const foot = k.H - 2;
  // legs, braces and the down pipe, back to front
  k.rect('steel.3', 15, 40, 3, foot - 39);
  k.rect('steel.4', 15, 40, 1, foot - 39);
  for (let i = 0; i < 18; i++) {
    k.rect('steel.2', 7 + i, 44 + i, 2, 2);
    k.rect('steel.2', 23 - i, 44 + i, 2, 2);
  }
  for (const lx of [4, 25]) {
    k.rect('steel.2', lx, 38, 3, foot - 37);
    k.rect('steel.3', lx, 38, 1, foot - 37);
    k.rect('steel.1', lx + 2, 38, 1, foot - 37);
  }
  k.rect('steel.2', 4, 64, 24, 2);
  // the platform
  k.ink(1, 37, 30, 4);
  k.rect('steel.3', 2, 38, 28, 2);
  k.rect('steel.4', 2, 38, 28, 1);
  // the tank
  k.ellipse('sky.1', 3, 28, 26, 10);
  k.rect('sky.1', 3, 13, 26, 20);
  k.tint('sky.1', 'sky.2', 5, 13, 4, 26);
  k.tint('sky.1', 'sky.0', 23, 13, 6, 26);
  k.rect('steel.5', 3, 22, 26, 3);
  k.rect('steel.4', 23, 22, 6, 3);
  // the cap: a low cone with a knob
  k.ink(1, 12, 30, 2);
  for (let r = 0; r < 9; r++) {
    const half = 4 + Math.round(r * 1.25);
    k.rect('brick.1', 16 - half, 3 + r, half * 2, 1);
    k.rect('brick.2', 16 - half, 3 + r, Math.max(2, half - 3), 1);
    k.rect('brick.0', 16 + half - 3, 3 + r, 3, 1);
  }
  k.rect('brick.0', 2, 11, 28, 1);
  k.rect('steel.3', 15, 1, 2, 2);
  return k.finish(id, { footprint: { w: 2, h: 1 }, places: { foot: { dx: 0, dy: 1 } }, castHeight: 60 });
}
