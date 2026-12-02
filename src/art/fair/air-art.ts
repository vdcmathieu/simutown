/**
 * Things in the air: a kite that rides the wind above the green and a bunch of balloons
 * tied to a peg. Both sway slowly; frames are the same pieces set a pixel apart.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { bar, canvas, inked, paste } from './kit';

// A diamond kite in red and yellow quarters, short above the spar and long below it.
const diamond = sprite(`
  ........00........
  .......0zq0.......
  ......0zzqq0......
  .....0zzyqqq0.....
  ....0zzyyqqqq0....
  ...0zzyyyqqqqq0...
  ..0zzyyyyqqqqqq0..
  .0zzyyyyyqqqqqqq0.
  0zyyyyyyyqqqqqqqp0
  .0rqqqqqqyyyyyyx0.
  .0rqqqqqqyyyyyyx0.
  ..0rqqqqqyyyyyx0..
  ..0rqqqqqyyyyyx0..
  ...0qqqqqyyyyx0...
  ...0qqqqqyyyyx0...
  ....0qqqqyyyx0....
  ....0qqqqyyyx0....
  .....0qqqyyx0.....
  .....0qqqyyx0.....
  ......0qqyx0......
  ......0qqyx0......
  .......0qx0.......
  ........00........
`);
// Bows on the tail, 3 x 3 of cloth each.
const bow = (light: string, base: string, shade: string): Sprite => sprite(`${light}${base}${base}\n${base}${base}${shade}\n${base}${shade}${shade}`);

/**
 * One frame of the kite, 48 x 72: the kite high above the tile to the right of its own, its
 * tail swung `sway` pixels, and the line that runs down to the hand of a child who stands
 * on the kite's tile, facing right (13 px in, 14 px above the base line).
 */
function kiteFrame(lift: number, sway: number): Sprite {
  let s = canvas(48, 72);
  const y0 = 2 + lift;
  const kx = 23 + (lift ? 1 : 0);
  const bows = [bow('f', '9', '8'), bow('*', '*', '+'), bow('7', '7', '6')];
  // the line: taut, from the hand to the middle of the kite
  for (let y = 58; y > y0 + 9; y--) s = bar(s, 13 + Math.round(((kx + 8 - 13) * (58 - y)) / (58 - y0 - 9)), y, 1, 1, '0');
  // the tail: an ink line that snakes down from the foot of the kite, with three bows
  for (let i = 0; i < 24; i++) {
    const x = 31 + Math.round(Math.sin((i + sway * 3) / 3.2) * 3) + (i > 12 ? sway : 0);
    s = bar(s, x, y0 + 23 + i, 1, 1, '0');
    if (i % 8 === 5) s = paste(s, bows[(i - 5) / 8]!, x - 1, y0 + 22 + i);
  }
  s = paste(s, diamond, kx, y0);
  return inked(s);
}

/** The kite's slow loop: it lifts and drifts a pixel while the tail swings. */
export const kiteFrames: Sprite[] = [kiteFrame(0, 0), kiteFrame(1, 1), kiteFrame(0, 1), kiteFrame(1, 0)];

// One balloon, 7 x 8, in role letters: L light, B base, S shade.
const balloonArt = `
  ..LBB..
  .L5BBB.
  .LBBBB.
  LBBBBBS
  LBBBBBS
  .BBBBS.
  .BBBSS.
  ..BSS..
`;
const balloon = (L: string, B: string, S: string): Sprite =>
  sprite(balloonArt.replace(/L/g, L).replace(/B/g, B).replace(/S/g, S));

const peg = sprite(`
  .ww.
  wwvv
  wvvu
  .vu.
`);

/** One frame of the bunch, 16 x 36: three balloons leaning `dx` pixels on strings from a peg. */
function bunchFrame(dx: number, dy: number): Sprite {
  let s = canvas(16, 36);
  // three strings from the peg to the knots
  for (let r = 14; r < 31; r++) {
    const t = (30 - r) / 16;
    for (const reach of [-4, 0, 4]) s = bar(s, 7 + Math.round((reach + dx) * t), r, 1, 1, '0');
  }
  s = paste(s, peg, 6, 31);
  s = inked(s);
  s = paste(s, inked(paste(canvas(9, 10), balloon('f', '9', '8'), 1, 1)), 6 + dx, 5 + dy);
  s = paste(s, inked(paste(canvas(9, 10), balloon('z', 'y', 'x'), 1, 1)), dx, 4 + dy);
  s = paste(s, inked(paste(canvas(9, 10), balloon('r', 'q', 'p'), 1, 1)), 3 + dx, dy);
  return s;
}

/** The bunch's slow sway: right, up, back. */
export const balloonFrames: Sprite[] = [bunchFrame(0, 0), bunchFrame(1, 0), bunchFrame(1, 1), bunchFrame(0, 1)];
