// Colour variants of the soft furniture: the sofa, the armchair, the rugs and the beds in
// teal, plum, rose and blue. Each is the built-in sprite recoloured ramp for ramp, with
// the same footprint, seats and places as the piece it comes from.
import type { Slot } from '../../core/palette';
import { recolor } from '../../core/sprite';
import type { PropDef } from '../../core/types';
import { homeProps } from './home';
import { livingProps } from './living';

/** A colour as the three tones a recolour needs: light, base, shade. */
type Tones = readonly [light: Slot, base: Slot, shade: Slot];
/**
 * Teal, plum and rose have two tones: their light and base are the same slot, so a cushion
 * is told from the back by the ink between them. Blue has all three.
 */
const COLOURS: Record<string, Tones> = {
  teal: ['teal.1', 'teal.1', 'teal.0'],
  plum: ['plum.1', 'plum.1', 'plum.0'],
  rose: ['rose.1', 'rose.1', 'rose.0'],
  blue: ['sky.2', 'sky.1', 'sky.0'],
};

/** `base` under a new id, its sprite's slots swapped by `map`. */
function variant(base: PropDef, id: string, map: Partial<Record<Slot, Slot>>): PropDef {
  return { ...base, id, sprite: recolor(base.sprite, map) };
}

const defs: PropDef[] = [];
for (const [name, [light, base, shade]] of Object.entries(COLOURS)) {
  // upholstery is drawn in brick
  const cloth = { 'brick.2': light, 'brick.1': base, 'brick.0': shade };
  defs.push(variant(livingProps.sofa!, `sofa-${name}`, cloth));
  defs.push(variant(livingProps.armchair!, `armchair-${name}`, cloth));
  // the rug keeps its golden diamond; its pale bands turn to cream where the ramp has no light tone
  defs.push(variant(homeProps.rug!, `rug-${name}`, { 'brick.2': light === base ? 'cream.2' : light, 'brick.1': base, 'brick.0': shade }));
  // the single bed's blanket is teal, the double bed's quilt and the round rug are rose
  if (name !== 'teal') defs.push(variant(homeProps.bed!, `bed-${name}`, { 'teal.1': base, 'teal.0': shade }));
  if (name !== 'rose') {
    defs.push(variant(livingProps['bed-double']!, `bed-double-${name}`, { 'rose.1': base, 'rose.0': shade }));
    defs.push(variant(homeProps['rug-round']!, `rug-round-${name}`, { 'rose.1': base, 'rose.0': shade }));
  }
}

/** The colour variants, by id: `sofa-teal`, `armchair-plum`, `rug-blue`, `bed-rose`, `bed-double-teal`, `rug-round-blue`... */
export const variantProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));
