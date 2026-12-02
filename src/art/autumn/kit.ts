import { sprite, type Sprite } from '../../core/sprite';

// Two small helpers for the bigger props of the pack, which are drawn as fill only.

/**
 * A standing prop from a grid of fill: every empty pixel that touches a coloured one
 * becomes ink, which closes the outline and rounds its corners. Ink already in the grid
 * (a line between two parts) is kept. Leave a free row and column around the drawing.
 * The sprite is anchored at its bottom-left corner.
 */
export function outlined(art: string): Sprite {
  const rows = art
    .split('\n')
    .map((r) => r.trim())
    .filter((r) => r !== '');
  const at = (x: number, y: number): string => rows[y]?.[x] ?? '.';
  const filled = (x: number, y: number): boolean => at(x, y) !== '.' && at(x, y) !== '0';
  const grid = rows.map((row, y) =>
    [...row].map((ch, x) => (ch === '.' && (filled(x, y - 1) || filled(x - 1, y) || filled(x + 1, y) || filled(x, y + 1)) ? '0' : ch)).join(''),
  );
  return sprite(grid.join('\n'), { anchor: [0, grid.length] });
}

/** Paste sprites into an empty w x h box anchored at its bottom-left, later ones on top. [x, y] is a part's top-left. */
export function compose(w: number, h: number, ...parts: (readonly [part: Sprite, x: number, y: number])[]): Sprite {
  const px = new Uint8Array(w * h);
  for (const [p, x0, y0] of parts) {
    if (x0 < 0 || y0 < 0 || x0 + p.w > w || y0 + p.h > h) throw new Error(`compose: a ${p.w}x${p.h} part at [${x0}, ${y0}] leaves the ${w}x${h} box`);
    for (let y = 0; y < p.h; y++) {
      for (let x = 0; x < p.w; x++) {
        const v = p.px[y * p.w + x]!;
        if (v !== 0) px[(y0 + y) * w + x0 + x] = v;
      }
    }
  }
  return { w, h, px, ax: 0, ay: h };
}
