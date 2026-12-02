/**
 * Small helpers for assembling the fair's sprites from text grids.
 *
 * Big props (a swing set, a carousel, a stall) are a few flat bars plus small hand-drawn
 * pieces. They are laid out on a canvas in grid letters (docs/style/palette.png), and
 * `inked` then closes the 1-pixel outline, so no coloured pixel can touch the air.
 */
import { LEGEND, type Sprite, sprite } from '../../core/sprite';
import { type Slot, slotIndex } from '../../core/palette';

const INK = slotIndex('steel.0');

/** The palette index of a grid letter (`y` is brick.1); `.` is 0, transparent. */
function index(letter: string): number {
  const slot = LEGEND[letter];
  if (slot === undefined) throw new Error(`fair kit: unknown grid letter "${letter}"`);
  return slot === null ? 0 : slotIndex(slot as Slot);
}

/** A text grid as a prop sprite: anchored at its bottom-left corner. */
export function grid(art: string): Sprite {
  const s = sprite(art);
  return { ...s, ax: 0, ay: s.h };
}

/** An empty canvas for a prop, anchored at its bottom-left corner. */
export function canvas(w: number, h: number): Sprite {
  return { w, h, px: new Uint8Array(w * h), ax: 0, ay: h };
}

/** Fill a rectangle with one grid letter. Returns a new sprite. */
export function bar(s: Sprite, x: number, y: number, w: number, h: number, letter: string): Sprite {
  const px = new Uint8Array(s.px);
  const v = index(letter);
  for (let yy = Math.max(0, y); yy < Math.min(s.h, y + h); yy++) {
    for (let xx = Math.max(0, x); xx < Math.min(s.w, x + w); xx++) px[yy * s.w + xx] = v;
  }
  return { ...s, px };
}

/**
 * A stack of bars: one row per letter of `letters`, top to bottom, each `w` wide.
 * `bars(s, 2, 1, 40, 'zyyx')` is a 4-pixel beam with a lit top and a shaded underside.
 */
export function bars(s: Sprite, x: number, y: number, w: number, letters: string): Sprite {
  let out = s;
  [...letters].forEach((l, i) => (out = bar(out, x, y + i, w, 1, l)));
  return out;
}

/** The same sideways: one column per letter, left to right, each `h` tall. A post. */
export function post(s: Sprite, x: number, y: number, h: number, letters: string): Sprite {
  let out = s;
  [...letters].forEach((l, i) => (out = bar(out, x + i, y, 1, h, l)));
  return out;
}

/** Copy `piece` onto `base` with its top-left corner at [x, y]. Empty pixels are skipped. */
export function paste(base: Sprite, piece: Sprite, x: number, y: number): Sprite {
  const px = new Uint8Array(base.px);
  for (let yy = 0; yy < piece.h; yy++) {
    for (let xx = 0; xx < piece.w; xx++) {
      const v = piece.px[yy * piece.w + xx]!;
      const tx = x + xx;
      const ty = y + yy;
      if (v !== 0 && tx >= 0 && ty >= 0 && tx < base.w && ty < base.h) px[ty * base.w + tx] = v;
    }
  }
  return { ...base, px };
}

/** Erase a rectangle. */
export function cut(s: Sprite, x: number, y: number, w: number, h: number): Sprite {
  return bar(s, x, y, w, h, '.');
}

/**
 * Close the outline: every empty pixel that touches a coloured pixel becomes ink.
 * Pixels on an `open` side of the box are left alone, for pieces that join a neighbour.
 */
export function inked(s: Sprite): Sprite {
  const px = new Uint8Array(s.px);
  const coloured = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= s.w || y >= s.h) return false;
    const v = s.px[y * s.w + x]!;
    return v !== 0 && v !== INK;
  };
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      if (s.px[y * s.w + x] !== 0) continue;
      if (coloured(x - 1, y) || coloured(x + 1, y) || coloured(x, y - 1) || coloured(x, y + 1)) px[y * s.w + x] = INK;
    }
  }
  return { ...s, px };
}

/** Keep only some slots of a sprite, optionally repainted: the recipe for an emissive layer. */
export function only(s: Sprite, map: Partial<Record<Slot, Slot>>): Sprite {
  const table = new Map<number, number>();
  for (const [from, to] of Object.entries(map) as [Slot, Slot][]) table.set(slotIndex(from), slotIndex(to));
  return { ...s, px: s.px.map((v) => table.get(v) ?? 0) };
}
