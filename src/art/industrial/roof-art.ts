/**
 * What stands on the flat roof of a works: a cowl vent, a ventilation unit and a small
 * tank. Each is seen from the front and carries its own ink; its last row stands on the roof.
 */
import { sprite, type Sprite } from '../../core/sprite';

/** A cowl vent on a short pipe. */
export const cowlVent: Sprite = sprite(`
  ..000000..
  .05444430.
  0544444320
  .00000000.
  ...0430...
  ...0430...
  ...0430...
`);

/** A ventilation unit: a low box with a slatted front. */
export const ventUnit: Sprite = sprite(`
  .000000000000.
  05555555555540
  04444444444430
  04222422242230
  04444444444430
  04222422242230
  04444444444430
  03333333333320
`);

/** A small roof tank on two feet. */
export const roofTank: Sprite = sprite(`
  ..00000000..
  .0f99999980.
  0f9999999980
  0f9999999980
  0f9999999980
  099999999880
  .0888888880.
  ..00000000..
  ..030..030..
`);

/** The pieces by name, for a shed's spec. */
export const ROOF_PIECES = { vent: cowlVent, unit: ventUnit, tank: roofTank };
