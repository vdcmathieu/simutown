/**
 * A thatched roof: straw instead of tiles. It has its own, softer face (broad layers with
 * a ragged lower edge and a few loose straws), a rolled ridge with a scalloped hem, and a
 * thick, shaggy eave. Drawn in the red (brick) ramp like every roof; `roof` tints it.
 */
import { slotIndex } from '../../core/palette';
import { type Canvas, canvas, INK } from './canvas';

/** A small deterministic hash of two whole numbers, from 0 to n - 1: uneven runs without a random generator. */
export function pick(a: number, b: number, n: number): number {
  let h = (Math.imul(a + 1, 374761393) + Math.imul(b + 1, 668265263)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) % n;
}

/**
 * Cut a row of `w` pixels into runs of `min` to `max` pixels, and give every pixel the
 * value `f(run, place in run, run length)`. `seed` picks the cut.
 */
export function runs(w: number, min: number, max: number, seed: number, f: (run: number, i: number, len: number) => number): number[] {
  const out: number[] = [];
  for (let run = 0; out.length < w; run++) {
    const len = min + pick(run, seed, max - min + 1);
    for (let i = 0; i < len && out.length < w; i++) out.push(f(run, i, len));
  }
  return out;
}

/** Thatch layers are this many rows apart: never a multiple of the 5-pixel tile course. */
const LAYER = 11;
/** The ridge roll and its scalloped hem take the top 7 rows. */
const RIDGE = 7;

/**
 * Build a thatched roof `w` by `h` pixels. `lean` is how far each side leans in (0 for a
 * gable); right of `join` the layers sit 5 rows lower, like the tile face of a wide roof.
 */
export function thatchRoof(w: number, h: number, lean: number, join: number): Canvas {
  const S = slotIndex('brick.0');
  const B = slotIndex('brick.1');
  const L = slotIndex('brick.2');
  const c = canvas(w, h);
  // The silhouette: rounded shoulders, sides that lean in on a hip, and an eave whose
  // lower edge hangs a pixel lower in uneven tufts.
  const drop = runs(w, 3, 7, 1, (run) => run % 2);
  const inset = (y: number): number => {
    const hip = y >= h - 5 ? 0 : Math.round((lean * (h - 6 - y)) / (h - 6));
    const round = y === 0 ? 3 : y === 1 ? 1 : y === h - 1 ? 2 : y === h - 2 ? 1 : 0;
    return hip + round;
  };
  const inside = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < w && y <= h - 1 - drop[x]! && Math.min(x, w - 1 - x) >= inset(y);
  const set = (x: number, y: number, v: number): void => {
    if (inside(x, y)) c.px[y * w + x] = v;
  };

  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) set(x, y, B);

  // layers: a ragged shade line every 11 rows, and a lit row under it where the next layer begins
  for (let k = 0; RIDGE + 8 + k * LAYER < h - 8; k++) {
    const edge = runs(w, 2, 6, 10 + k, (run) => pick(run, k, 3));
    const lit = runs(w, 3, 8, 40 + k, (run) => run % 2);
    for (let x = 0; x < w; x++) {
      const y = RIDGE + 8 + k * LAYER + edge[x]! + (x >= join ? 5 : 0);
      if (y >= h - 8) continue;
      set(x, y, S);
      if (lit[x] === 1) set(x, y + 1, L);
    }
  }
  // loose straws: short upright strokes, about one to every 60 pixels
  for (let cy = 0; cy * 4 + RIDGE < h - 9; cy++) {
    for (let cx = 0; cx * 5 < w; cx++) {
      if (pick(cx, cy, 3) !== 0) continue;
      const x = cx * 5 + pick(cx, cy + 50, 5);
      const y = RIDGE + 1 + cy * 4 + pick(cx, cy + 90, 2);
      const tone = pick(cx, cy + 130, 3) === 0 ? L : S;
      for (let i = 0; i < 2 + pick(cx, cy + 170, 3); i++) if (y + i < h - 6) set(x, y + i, tone);
    }
  }
  // the ridge: a pale roll of straw whose hem hangs in scallops, each closed by a shade line
  for (let x = 0; x < w; x++) {
    for (let y = 1; y <= 4; y++) set(x, y, L);
    const u = x % 6;
    set(x, 5, u === 0 || u === 5 ? S : L);
    set(x, 6, u === 0 || u === 5 ? B : S);
  }
  // the eave: a lit lip, then the cut ends of the straw, three rows thick and combed:
  // every few columns a straw of the base tone runs down into the shade
  for (let x = 0; x < w; x++) {
    const b = h - 1 - drop[x]!;
    set(x, b - 4, L);
    for (let y = b - 3; y < b; y++) set(x, y, S);
    if (pick(x, 3, 3) === 0) {
      set(x, b - 3, B);
      set(x, b - 2, B);
    }
  }
  // the sides: lit on the left, shaded on the right, two pixels wide
  for (let y = 2; y < h - 2; y++) {
    const i = inset(y);
    for (const d of [1, 2]) {
      set(i + d, y, L);
      set(w - 1 - i - d, y, S);
    }
  }
  // ink every pixel on the rim of the silhouette
  const ink = slotIndex(INK);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (inside(x, y) && !(inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1))) c.px[y * w + x] = ink;
    }
  }
  return c;
}
