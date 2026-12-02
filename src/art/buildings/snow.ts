/**
 * Snow on a roof. It lies on any roof colour: white from the ridge down to a soft, lobed
 * edge a little above the eave, where one course of the roof's own tiles (or straw) still
 * shows. The snow rounds the roof's shoulders, so a snowed roof has a softer silhouette.
 */
import { slotIndex } from '../../core/palette';
import { sprite, type Sprite } from '../../core/sprite';
import { type Canvas, INK } from './canvas';
import { pick, runs } from './thatch';

/**
 * Lay snow on a finished roof. Big roofs keep 10 rows of tile showing at the eave, small
 * caps (turrets, under 20 rows) keep 6. Changes the canvas and returns it.
 */
export function snowOn(c: Canvas): Canvas {
  const { w, h } = c;
  const white = slotIndex('steel.5');
  const shade = slotIndex('steel.4');
  const ink = slotIndex(INK);
  const at = (x: number, y: number): number => c.px[y * w + x]!;
  const snowy = (x: number, y: number): boolean => x >= 0 && x < w && at(x, y) !== 0 && at(x, y) !== ink;
  const small = h < 20;
  const base = small ? h - 7 : h - 11;
  // the lower edge: lobes 5 to 9 pixels wide that hang 0 to 2 rows
  const edge = small ? new Array<number>(w).fill(0) : runs(w, 5, 9, 21, (run, i, len) => Math.min(pick(run, 5, 3), i, len - 1 - i));

  // white down to the edge; the lip of a hanging lobe is two rows of shade
  for (let x = 0; x < w; x++) {
    const line = base + edge[x]!;
    for (let y = 1; y <= line; y++) if (snowy(x, y)) c.px[y * w + x] = y === line || (y === line - 1 && edge[x]! > 0) ? shade : white;
  }
  // the shaded side: two pixels along the right edge of every snowy row
  for (let y = 2; y < base; y++) {
    let x = w - 1;
    while (x > 0 && !snowy(x, y)) x--;
    c.px[y * w + x] = shade;
    c.px[y * w + x - 1] = shade;
  }
  if (!small) {
    // the ridge under the snow: a broken shade line
    const ridge = runs(w, 4, 9, 22, (run) => run % 2);
    for (let x = 3; x < w - 3; x++) if (ridge[x] === 0 && at(x, 4) === white) c.px[4 * w + x] = shade;
    // a few soft drifts on the slope: short shade lines, each with a shorter one under its right end
    for (let cy = 0; 9 + cy * 7 < base - 4; cy++) {
      for (let cx = 0; cx * 18 < w; cx++) {
        if (pick(cx, cy + 300, 3) === 0) continue;
        const x0 = cx * 18 + pick(cx, cy + 340, 10);
        const y = 9 + cy * 7 + pick(cx, cy + 380, 3);
        const len = 5 + pick(cx, cy + 420, 5);
        for (let i = 0; i < len; i++) {
          if (x0 + i < w - 5 && at(x0 + i, y) === white) c.px[y * w + x0 + i] = shade;
          if (i >= len - 3 && x0 + i + 2 < w - 5 && at(x0 + i + 2, y + 1) === white) c.px[(y + 1) * w + x0 + i + 2] = shade;
        }
      }
    }
    // round the shoulders: the top corners lose two more pixels each (thatch is round already)
    const first = c.px.subarray(0, w).findIndex((v) => v !== 0);
    const square = at(first - 1, 1) !== 0 && (first < 2 || at(first - 2, 1) === 0);
    for (const [x, dir] of square ? ([[first, 1], [w - 1 - first, -1]] as const) : []) {
      c.px[x] = 0;
      c.px[x + dir] = 0;
      c.px[w + x - dir] = 0;
      c.px[w + x] = ink;
      c.px[w + x + dir] = ink;
    }
  }
  return c;
}

/** The chimney under a cap of snow, 12x16: two rows taller than the bare one. */
export const snowChimney: Sprite = sprite(`
  ...000000...
  .0055555500.
  055555555540
  000000000000
  043333333320
  000000000000
  .0443333320.
  .0443333320.
  .0443333320.
  .0443333320.
  .0443333320.
  .0443333320.
  .0443333320.
  .0443333320.
  .0443333320.
  .0000000000.
`);
/** Rows the snowy chimney stands taller than the bare one. */
export const SNOW_CHIMNEY_EXTRA = 2;
