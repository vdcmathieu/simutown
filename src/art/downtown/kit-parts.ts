/**
 * The pieces an office is painted from: wall materials, a band of glass, glass doors and a
 * seeded hash. `makeOffice` in kit.ts puts them together.
 */
import { type Slot, slotIndex } from '../../core/palette';
import { type Canvas, glazed, type Part, rect } from '../buildings/canvas';

/** The wall materials of an office: concrete, cream or pale yellow plaster, brick, teal sheet metal, pale blue panels. */
export type WallKind = 'concrete' | 'plaster' | 'yellow' | 'brick' | 'teal' | 'sky';

/** The tones of a wall: the parapet's lit lip, the face, its shade, and the deepest line. */
export interface Wall {
  lip: Slot;
  base: Slot;
  shade: Slot;
  deep: Slot;
  /** What breaks the face: nothing, upright seams (sheet metal) or a few bricks. */
  joints: 'none' | 'seams' | 'bricks';
}

/** Every wall material. */
export const WALLS: Record<WallKind, Wall> = {
  concrete: { lip: 'steel.5', base: 'steel.4', shade: 'steel.3', deep: 'steel.2', joints: 'none' },
  plaster: { lip: 'steel.5', base: 'cream.2', shade: 'cream.1', deep: 'cream.0', joints: 'none' },
  yellow: { lip: 'cream.2', base: 'ochre.3', shade: 'cream.1', deep: 'cream.0', joints: 'none' },
  brick: { lip: 'steel.4', base: 'brick.2', shade: 'brick.1', deep: 'brick.0', joints: 'bricks' },
  teal: { lip: 'steel.5', base: 'teal.1', shade: 'teal.0', deep: 'teal.0', joints: 'seams' },
  // Pale blue panels: their shade is the colour of the glass, so the mullions vanish and a band reads as one ribbon.
  sky: { lip: 'steel.5', base: 'sky.2', shade: 'sky.1', deep: 'sky.0', joints: 'none' },
};

/** A well-mixed hash of three integers, 0..1. The same inputs always give the same value. */
export function hash(a: number, b: number, seed: number): number {
  let h = (Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul(b | 0, 0x165667b1) ^ Math.imul(seed | 0, 0x9e3779b1)) | 0;
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** A patch of wall face: the base tone, with upright seams on sheet metal. Bricks come last, with `brickMarks`. */
export function wallFace(c: Canvas, wall: Wall, x: number, y: number, w: number, h: number): void {
  rect(c, wall.base, x, y, w, h);
  if (wall.joints === 'seams') {
    for (let sx = x + 7; sx < x + w - 1; sx += 8) rect(c, wall.shade, sx, y, 1, h);
  }
}

/**
 * A few whole bricks on a finished brick wall, inside the box (x, y, w, h): each 4 x 2, on
 * 4-pixel courses, at least 2 pixels clear of every window, door, sill and edge, and far
 * from the other bricks. Call it once the openings are painted. At most `count` bricks.
 */
export function brickMarks(c: Canvas, wall: Wall, x: number, y: number, w: number, h: number, seed: number, count = 9): void {
  const base = slotIndex(wall.base);
  const free = (bx: number, by: number): boolean => {
    for (let py = by - 2; py < by + 4; py++) for (let px = bx - 2; px < bx + 6; px++) if (c.px[py * c.w + px] !== base) return false;
    return true;
  };
  const spots: { bx: number; by: number; rank: number }[] = [];
  for (let by = y + 2; by + 4 <= y + h; by += 4) {
    // odd courses are shifted half a brick, as in a real bond
    for (let bx = x + 2 + ((by - y) % 8 < 4 ? 0 : 2); bx + 6 <= x + w; bx++) {
      if (free(bx, by)) spots.push({ bx, by, rank: hash(bx, by, seed) });
    }
  }
  spots.sort((a, b) => a.rank - b.rank);
  const kept: { bx: number; by: number }[] = [];
  for (const s of spots) {
    if (kept.length >= count) break;
    // never two close together on a course, nor one above the other
    const dx = (k: { bx: number }): number => Math.abs(k.bx - s.bx);
    const dy = (k: { by: number }): number => Math.abs(k.by - s.by);
    if (kept.some((k) => (dx(k) < 20 && dy(k) < 8) || (dx(k) < 12 && dy(k) < 20))) continue;
    kept.push(s);
    rect(c, wall.shade, s.bx, s.by, 4, 2);
  }
}

/** One pane of glass: where it is, for lighting it at dusk. */
export interface Pane {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * A band of glass `w` wide and `h` tall, cut into `n` panes by 1-pixel mullions in the wall's
 * shade. The glass is sky.1 under a sky.0 shadow; panes picked by the seed carry a slanted
 * sky.2 glint, never two side by side. Returns the panes.
 */
export function glassBand(c: Canvas, wall: Wall, x: number, y: number, w: number, h: number, n: number, seed: number): Pane[] {
  rect(c, 'sky.1', x, y, w, h);
  rect(c, 'sky.0', x, y, w, 1);
  const panes: Pane[] = [];
  const glass = w - (n - 1);
  let px = x;
  let glinted = false;
  for (let i = 0; i < n; i++) {
    // the remainder goes to the outer panes, so the band stays symmetric
    const extra = glass % n;
    const pw = Math.floor(glass / n) + (i < Math.ceil(extra / 2) || i >= n - Math.floor(extra / 2) ? 1 : 0);
    panes.push({ x: px, y, w: pw, h });
    const glint: boolean = !glinted && pw >= 5 && h >= 6 && hash(px, y, seed) < 0.22;
    if (glint) for (let k = 0; k < 3; k++) rect(c, 'sky.2', px + 1 + k, y + 4 - k, 1, 1);
    glinted = glint;
    px += pw;
    if (i < n - 1) rect(c, wall.shade, px++, y, 1, h);
  }
  return panes;
}

/** A single glass door, 16 x 24: a slate frame, a pane with a push bar, a stone threshold. */
export const glassDoor: Part = glazed(`
  2222222222222222
  2333333333333332
  2388888888888832
  2399999999999932
  23999f9999999932
  2399f99999999932
  239f999999999932
  2399999999999932
  2399999999999932
  2399999999999932
  2399999999999932
  2399999999qq9932
  2399999999qq9932
  2399999999999932
  2399999999999932
  2399999999999932
  2399999999999932
  2399999999999932
  2399999999999932
  2399999999999932
  2399999999999932
  2333333333333332
  2222222222222222
  4444444444444444
`);

/** A glass double door, 32 x 24: two leaves that meet in the middle, a bar on each. */
export const glassDoubleDoor: Part = glazed(`
  22222222222222222222222222222222
  23333333333333333333333333333332
  23888888888888322388888888888832
  23999999999999322399999999999932
  23999f99999999322399999f99999932
  2399f999999999322399999999999932
  239f9999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  2399999999qq993223qq999999999932
  2399999999qq993223qq999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23999999999999322399999999999932
  23333333333333333333333333333332
  22222222222222222222222222222222
  44444444444444444444444444444444
`);
