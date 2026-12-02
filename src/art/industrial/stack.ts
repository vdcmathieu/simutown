/**
 * The two marks of a factory: the sawtooth roof, seen in profile with its glazed slopes
 * facing left, and the tall chimney stack with a banded top.
 */
import type { Works } from './kit';

/**
 * A sawtooth roof `w` wide and `h` tall with its foot on row `y + h`. Each tooth rises to
 * the right and drops straight down; its slope is a band of glass 9 pixels wide, and the
 * rest is the pale end wall of the roof. `lit` lists the teeth whose glass glows at dusk.
 */
export function sawtooth(k: Works, x: number, y: number, w: number, h: number, teeth: number, lit: number[]): void {
  const tw = Math.floor(w / teeth);
  for (let i = 0; i < teeth; i++) {
    const tx = x + i * tw;
    const width = i === teeth - 1 ? x + w - tx : tw;
    for (let r = 0; r < h; r++) {
      // the slope climbs 2 pixels along for every row
      const left = tx + Math.max(0, width - 3 - (r + 1) * 2 + (r === 0 ? 1 : 0));
      const right = tx + width - 1;
      const glass = Math.min(9, right - left - 2);
      k.rect('steel.4', left, y + r, right - left, 1);
      k.rect('steel.3', right - 2, y + r, 2, 1);
      if (glass > 0) {
        k.rect('sky.1', left, y + r, glass, 1);
        k.dot('sky.0', left + glass - 1, y + r);
        if (r % 5 === 2) k.dot('sky.2', left + 1, y + r);
        if (lit.includes(i)) k.glow(r % 4 === 1 ? 'ochre.3' : 'ochre.2', left, y + r, glass - 1, 1);
      }
      if (i < teeth - 1) k.ink(right, y + r, 1, 1);
    }
    // the ridge cap
    k.rect('steel.5', tx + width - 4, y, 2, 1);
  }
}

/**
 * A round chimney stack `h` pixels tall standing on the ground at the base line `base`,
 * 12 pixels wide on a square footing, drawn over whatever is behind it. Brick, lit on the
 * left, with two white bands under an iron lip.
 */
export function chimneyStack(k: Works, x: number, base: number, h: number): void {
  const top = base - h;
  const footing = 7;
  const mid = base - footing - Math.floor((h - footing) / 2);
  // the footing
  k.ink(x - 1, base - footing - 1, 14, footing + 1);
  k.rect('steel.4', x, base - footing, 12, footing - 1);
  k.rect('steel.5', x, base - footing, 12, 1);
  k.rect('steel.3', x + 10, base - footing, 2, footing - 1);
  k.rect('steel.2', x, base - 1, 12, 1);
  // the shaft: 10 wide below, 8 above
  const shaft = (sx: number, sw: number, y0: number, y1: number): void => {
    k.ink(sx - 1, y0, sw + 2, y1 - y0);
    k.rect('brick.1', sx, y0, sw, y1 - y0);
    k.rect('brick.2', sx, y0, 3, y1 - y0);
    k.rect('brick.0', sx + sw - 2, y0, 2, y1 - y0);
  };
  shaft(x + 1, 10, mid, base - footing - 1);
  shaft(x + 2, 8, top + 3, mid);
  k.ink(x + 1, mid, 10, 1);
  // two white bands
  for (const by of [top + 7, top + 16]) {
    k.rect('steel.5', x + 2, by, 8, 4);
    k.rect('steel.4', x + 8, by, 2, 4);
  }
  // the iron lip
  k.ink(x, top - 1, 12, 5);
  k.rect('steel.2', x + 1, top, 10, 3);
  k.rect('steel.3', x + 1, top, 4, 1);
  k.rect('steel.1', x + 9, top, 2, 3);
}
