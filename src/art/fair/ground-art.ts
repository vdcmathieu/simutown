/**
 * The mown lawn of the green: the grass of the town, cut in stripes. Each tile is a band
 * of lawn (moss.2) over a band the mower laid the other way (moss.3), so stripes run east
 * to west across any number of tiles whatever variant the renderer picks.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { TILE } from '../../core/types';
import { slotIndex } from '../../core/palette';

type Mark = readonly [mark: Sprite, x: number, y: number];

const blade = sprite(`
  .j
  j.
`);
const cut = sprite('ii');
const sprig = sprite(`
  h.
  .h
`);

/** One striped tile: rows 0-7 lawn, rows 8-15 the pale stripe, with small marks stamped on. */
function striped(...marks: Mark[]): Sprite {
  const px = new Uint8Array(TILE * TILE);
  px.fill(slotIndex('moss.2'), 0, TILE * 8);
  px.fill(slotIndex('moss.3'), TILE * 8);
  for (const [m, x0, y0] of marks) {
    for (let y = 0; y < m.h; y++) {
      for (let x = 0; x < m.w; x++) {
        const v = m.px[y * m.w + x]!;
        if (v !== 0) px[(y0 + y) * TILE + x0 + x] = v;
      }
    }
  }
  return { w: TILE, h: TILE, px, ax: 0, ay: 0 };
}

/** Four looks whose marks share no row and no column. */
export const stripedLawnTiles: Sprite[] = [
  striped(),
  striped([blade, 3, 2], [cut, 10, 12]),
  striped([cut, 4, 10]),
  striped([sprig, 11, 4], [cut, 1, 14]),
];
