// Small helpers for the winter pack's standing props.
import { slotIndex } from '../../core/palette';
import { sprite, type Sprite } from '../../core/sprite';

const INK = slotIndex('steel.0');

/**
 * A standing prop from a text grid, anchored at its bottom-left corner. The grid may be
 * drawn without its outline: every empty pixel that touches a coloured one (above, below,
 * left or right) becomes ink, which closes the silhouette and leaves its corners rounded.
 * Ink inside the prop, between parts that overlap, is drawn in the grid as usual.
 * Pass `open: 'left' | 'right'` sides in the grid itself (colour on the box edge) for
 * pieces that join a neighbour; a pixel on the edge of the box is left as drawn.
 */
export function standing(art: string): Sprite {
  const s = sprite(art);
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

/** A flat prop from a text grid, anchored at its bottom-left corner. No ink is added. */
export function lying(art: string): Sprite {
  const s = sprite(art);
  return { ...s, ax: 0, ay: s.h };
}

/** The same grid with some letters swapped, for an emissive layer or a second frame. */
export function swap(art: string, pairs: Record<string, string>): string {
  return art.replace(/[^\s]/g, (ch) => pairs[ch] ?? ch);
}
