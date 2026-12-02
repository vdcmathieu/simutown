/**
 * The tall things of the yard, painted with the kit: the gantry crane, five tiles wide and
 * four and a half tall, and the smoke that rises from the factory's stack.
 */
import type { Sprite } from '../../core/sprite';
import type { PropDef } from '../../core/types';
import { PAINT, type PaintName, Works } from './kit';

/**
 * A gantry crane: a painted beam on two legs, a yellow trolley with its hook hanging over
 * the middle, and a driver's cabin under the beam whose window is lit at dusk. Only the
 * left leg's tile is solid, so goods and people pass under the beam.
 */
export function gantryCrane(id: string, paint: PaintName): PropDef {
  const t = PAINT[paint];
  const k = new Works(5, 72);
  const foot = k.H - 2;
  // the legs, each on a wheeled foot, with a gusset under the beam
  for (const lx of [4, 70]) {
    k.rect(t.base, lx, 16, 6, foot - 20);
    k.rect(t.light, lx, 16, 2, foot - 20);
    k.rect(t.shade, lx + 4, 16, 2, foot - 20);
    for (let i = 0; i < 6; i++) k.rect(t.shade, lx === 4 ? lx + 6 : lx - 6 + i, 16 + i, 6 - i, 1);
    k.ink(lx - 3, foot - 5, 12, 1);
    k.rect('steel.2', lx - 2, foot - 4, 10, 5);
    k.rect('steel.3', lx - 2, foot - 4, 10, 1);
    k.rect('steel.1', lx, foot - 1, 2, 2);
    k.rect('steel.1', lx + 4, foot - 1, 2, 2);
  }
  // the hoist: cable, block and hook
  k.rect('steel.2', 39, 22, 2, 12);
  k.ink(35, 33, 10, 1);
  k.rect('ochre.2', 36, 34, 8, 5);
  k.rect('ochre.3', 36, 34, 8, 1);
  k.rect('ochre.1', 42, 35, 2, 4);
  k.rect('steel.2', 39, 40, 2, 5);
  k.rect('steel.2', 36, 44, 4, 2);
  k.rect('steel.2', 35, 41, 2, 4);
  // the beam, with hazard ends
  k.rect(t.base, 1, 5, 78, 10);
  k.rect(t.light, 1, 5, 78, 2);
  k.rect(t.shade, 1, 13, 78, 2);
  for (const ex of [1, 71]) {
    for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) k.dot((c + r) % 4 < 2 ? 'ochre.2' : 'steel.1', ex + c, 7 + r);
  }
  k.ink(1, 15, 78, 1);
  k.rect('steel.2', 10, 16, 60, 1);
  // the trolley
  k.ink(33, 15, 14, 8);
  k.rect('ochre.2', 34, 16, 12, 6);
  k.rect('ochre.3', 34, 16, 12, 1);
  k.rect('ochre.1', 44, 17, 2, 5);
  // the driver's cabin
  k.ink(54, 16, 14, 14);
  k.rect(t.light, 55, 17, 12, 12);
  k.rect(t.base, 55, 26, 12, 3);
  k.glass(56, 18, 10, 7, t.shade, 5, [0, 1]);
  k.light(61, 22, 20, { ground: false });
  return k.finish(id, { footprint: { w: 1, h: 1 }, places: { hook: { dx: 2, dy: 0 } }, castHeight: 24 });
}

/** One frame of smoke: three round puffs, white with a grey underside, blown to the right as they rise. */
function puffs(step: number): Sprite {
  const k = new Works(3, 32);
  for (let i = 2; i >= 0; i--) {
    const p = i + step / 4;
    if (p > 2.6) continue; // the last puff thins away
    const size = Math.round(5 + p * 3);
    const x = Math.round(6 + p * 11 - size / 2);
    const y = Math.round(17 - p * 5 - size / 2 + (i === 1 ? 1 : 0));
    k.ellipse('steel.4', x, y, size, size);
    k.ellipse('steel.5', x, y, size - 1, size - 2);
  }
  return k.plain();
}

/**
 * The smoke of the factory's stack: three puffs that rise over four slow frames. Three tiles
 * wide, with no ink and no shadow. The smoke leaves 6 pixels in from the left and 12 above the
 * foot of the sprite: place it so that point is on the lip of the stack, which hides its foot.
 */
export function stackSmoke(id: string): PropDef {
  const frames = [0, 1, 2, 3].map(puffs);
  return { id, sprite: frames[0]!, anim: { frames, fps: 2 }, flat: true, castHeight: 0 };
}
