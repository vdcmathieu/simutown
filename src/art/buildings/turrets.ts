/**
 * The turrets a building can carry on its ridge: the school's bell, the hall's clock, a
 * chapel's steeple and a barn's louvred vent. `TURRETS` builds each one by name.
 */
import { type Slot, slotIndex } from '../../core/palette';
import { sprite } from '../../core/sprite';
import { type Canvas, canvas, done, INK, Layers, rect } from './canvas';
import { roof, type RoofColor, tint } from './roofs';
import { bellTurret, clockTurret, type RoofPiece } from './rooftop';

/** `bell` for a school, `clock` for the hall, `steeple` for a chapel, `vent` for a barn. */
export type TurretKind = 'bell' | 'clock' | 'steeple' | 'vent';

/** Every turret, for menus and error messages. */
export const TURRET_KINDS: readonly TurretKind[] = ['bell', 'clock', 'steeple', 'vent'];

// The belfry of a steeple: a plastered box with an arched opening and a brass bell.
const belfry = sprite(`
  0cccccccccccccccb0
  0cccc11111111cccb0
  0ccc1111qq1111ccb0
  0ccc111qrqq111ccb0
  0ccc111qrqq111ccb0
  0ccc11qrqqqp11ccb0
  0ccc11qrqqqp11ccb0
  0ccc1qrqqqqqp1ccb0
  0ccc1pppppppp1ccb0
  0ccc1111oo1111ccb0
  0cccccccccccccccb0
  000000000000000000
`);

// A louvred box: wooden slats that let the hay breathe.
const louvres = sprite(`
  0cccccccccccccccb0
  0ccuuuuuuuuuuuucb0
  0ccuwwwwwwwwwwucb0
  0ccuvvvvvvvvvvucb0
  0ccuwwwwwwwwwwucb0
  0ccuvvvvvvvvvvucb0
  0ccuwwwwwwwwwwucb0
  0ccuuuuuuuuuuuucb0
  0cccccccccccccccb0
  000000000000000000
`);

// A brass ball for the tip of a spire.
const ball = sprite(`
  .00.
  0rq0
  0qp0
  .00.
`);

/** A spire 22 wide and 20 tall: a steep cone of tiles over a small eave, lit on its left. */
function spire(color: RoofColor, snow: boolean): Canvas {
  const w = 22;
  const coneH = 15;
  const c = canvas(w, coneH + 5);
  for (let y = 0; y < coneH; y++) {
    const half = 1 + Math.floor((y * 8) / (coneH - 1));
    const x0 = w / 2 - half;
    const band = Math.max(1, Math.floor(half / 3));
    rect(c, INK, x0 - 1, y, 2 * half + 2, 1);
    rect(c, y % 4 === 3 ? 'brick.0' : 'brick.1', x0, y, 2 * half, 1);
    rect(c, 'brick.2', x0, y, band, 1);
    rect(c, 'brick.0', x0 + 2 * half - band, y, band, 1);
  }
  // the eave: the usual lit lip, base, shade line and ink
  const rows: Slot[] = ['brick.2', 'brick.1', 'brick.1', 'brick.0', INK];
  rows.forEach((slot, i) => {
    rect(c, INK, 0, coneH + i, w, 1);
    rect(c, slot, 1, coneH + i, w - 2, 1);
  });
  c.px[(coneH + 4) * w] = 0;
  c.px[(coneH + 4) * w + w - 1] = 0;
  // snow clings to the lit side and the lip of the eave
  const lit = [...c.px.keys()].filter((i) => c.px[i] === slotIndex('brick.2'));
  const tinted = tint(c, color);
  if (snow) for (const i of lit) tinted.px[i] = slotIndex('steel.5');
  return tinted;
}

/** A chapel's steeple, 22x35: a belfry with a bell under a pointed spire and a brass ball. */
export function steeple(color: RoofColor, snow = false): RoofPiece {
  const cone = spire(color, snow);
  const capY = ball.h - 1;
  const boxY = capY + cone.h - 2;
  const l = new Layers(22, boxY + belfry.h);
  l.put(belfry, 2, boxY);
  l.put(cone, 0, capY);
  l.put(ball, 9, 0);
  return { day: done(l.day), rise: l.day.h - 4, sink: 4 };
}

/** A barn's vent, 22x20: a louvred box under a small hip cap. */
export function ventTurret(color: RoofColor, snow = false): RoofPiece {
  const cap = roof({ w: 22, h: 12, form: 'hip', color, lean: 4, snow });
  const l = new Layers(22, cap.h - 2 + louvres.h);
  l.put(louvres, 2, cap.h - 2);
  l.put(cap, 0, 0);
  return { day: done(l.day), rise: l.day.h - 4, sink: 4 };
}

/** Build a turret by name, capped in the roof's colour, under snow or not. */
export const TURRETS: Record<TurretKind, (color: RoofColor, snow?: boolean) => RoofPiece> = {
  bell: bellTurret,
  clock: clockTurret,
  steeple,
  vent: ventTurret,
};
