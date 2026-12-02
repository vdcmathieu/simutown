import { slotIndex } from '../../core/palette';
import { sprite } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';

// The farm's grids are drawn as fills: the colours of a thing, with ink (`0`) only where a
// line runs inside it (an eye, a seat over a backrest). `standing` then closes the
// silhouette with the 1-pixel ink outline of docs/STYLE.md. Because the outline only goes
// on the four sides of a coloured pixel, every outer corner comes out rounded.

const INK = slotIndex('steel.0');

/** The same sprite with every empty pixel beside a coloured one turned to ink. */
export function inked(s: Sprite): Sprite {
  const px = new Uint8Array(s.px);
  const filled = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < s.w && y < s.h && s.px[y * s.w + x] !== 0;
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      if (filled(x, y)) {
        const edge = x === 0 || y === 0 || x === s.w - 1 || y === s.h - 1;
        if (edge && s.px[y * s.w + x] !== INK) throw new Error(`inked: a coloured pixel at [${x}, ${y}] leaves no room for the outline`);
      } else if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) {
        px[y * s.w + x] = INK;
      }
    }
  }
  return { ...s, px };
}

/** A standing prop from a grid of fills: anchored at its bottom-left corner, outlined in ink. */
export function standing(grid: string): Sprite {
  const s = sprite(grid);
  return inked({ ...s, ax: 0, ay: s.h });
}

/** A flat prop from a grid: anchored at its bottom-left corner, no ink. */
export function lying(grid: string): Sprite {
  const s = sprite(grid);
  return { ...s, ax: 0, ay: s.h };
}
