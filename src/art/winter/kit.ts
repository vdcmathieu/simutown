// Small helpers for the winter pack's props.
import { slotIndex } from '../../core/palette';
import { type Legend, sprite, type Sprite } from '../../core/sprite';

const INK = slotIndex('steel.0');

/**
 * A standing prop from a text grid, anchored at its bottom-left corner. The grid may be
 * drawn without its outline: every empty pixel that touches a coloured one (above, below,
 * left or right) becomes ink, which closes the silhouette and leaves its corners rounded.
 * Ink between parts that overlap is drawn in the grid as usual. Colour on the edge of the
 * box stays as drawn: that is how a fence piece is left open towards the next one.
 */
export function standing(art: string, legend?: Legend): Sprite {
  const s = sprite(art, { legend });
  const px = new Uint8Array(s.px);
  const filled = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= s.w || y >= s.h) return false;
    const v = s.px[y * s.w + x]!;
    return v !== 0 && v !== INK;
  };
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      if (s.px[y * s.w + x] !== 0) continue;
      if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) px[y * s.w + x] = INK;
    }
  }
  return { w: s.w, h: s.h, px, ax: 0, ay: s.h };
}

/** A grid as it is drawn, anchored at its bottom-left corner: a flat prop, or an emissive layer. */
export function lying(art: string, legend?: Legend): Sprite {
  const s = sprite(art, { legend });
  return { ...s, ax: 0, ay: s.h };
}

/**
 * The same grid with letters swapped, for a recoloured part or an emissive layer.
 * With `rest`, every other letter becomes that one (use '.' to keep only what glows).
 */
export function swap(art: string, pairs: Record<string, string>, rest?: string): string {
  return art.replace(/[^\s]/g, (ch) => pairs[ch] ?? rest ?? ch);
}
