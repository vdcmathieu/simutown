// The nursery and the parlour: a cradle on rockers, a rocking chair, a chest of toys, and
// a fir in a tub, decorated with lights.
import type { PropDef } from '../../core/types';
import { Canvas, glow, outlined } from './draw';

// A cradle seen from its side: a hood at the head, dark inside, the baby's bonnet at its
// mouth against a rose blanket, on one thick rocker that curves up at both ends.
const cradleArt = `
  ................
  ..wwwww.........
  .wwvvvvw........
  .wvuuuuvv.......
  .wvuuuccc**+**..
  .wvuuuccc***+*..
  .wwwwwwwwwwwwww.
  .wvvvvvvvvvvvvu.
  .wvvvvvvvvvvvvu.
  .wvvvvvvvvvvvvu.
  .wvvvvvvvvvvvvu.
  .wvvvvvvvvvvvvu.
  ..uuuuuuuuuuuu..
  .wwwwwwwwwwwwwv.
  .uvvvvvvvvvvvvu.
  ...uuvvvvvvuu...
  .....uuuuuu.....
  ................
`;

// A rocking chair seen from its side, facing right: a tall back, an arm, a rose cushion,
// long curved rockers.
const rockingChairArt = `
  ................
  ..ww............
  ..wvu...........
  ..wvu...........
  ..wvu...........
  ..wvu...........
  ..wvu...........
  ..wvu...........
  ..wvu....wwww...
  ..wvu....vvvu...
  ..wvu......vu...
  ..wv********u...
  ..wv*******+u...
  ..wvwwwwwwwwwv..
  ..wvvvvvvvvvvu..
  ..wv.......vu...
  ..wv.......vu...
  .w.wv......vu.v.
  .wvwv......vuvu.
  ..wvvvvvvvvvvu..
  ...uuuuuuuuuu...
  ................
`;

// A toy chest, its lid open against the wall: a red ball, a yellow block and a teddy's
// ears show over the rim; a star is painted on its blue front.
function toyChestArt(): string {
  const c = new Canvas(16, 21);
  c.rect(2, 1, 12, 8, '9').rect(13, 1, 1, 8, '8').rect(2, 1, 12, 1, 'f').rect(3, 3, 10, 5, '8').rect(4, 4, 9, 4, '9');
  // the toys
  c.stamp(`
    .zz.
    zzzy
    zyyy
    .yx.
  `, 2, 6);
  c.stamp(`
    v..v
    vwwv
    wwwv
  `, 7, 7);
  c.stamp(`
    qqp
    qqp
    ppp
  `, 11, 7);
  c.rect(1, 10, 14, 9, '9').rect(14, 10, 1, 9, '8').rect(1, 18, 14, 1, '8').rect(1, 10, 14, 1, 'f');
  c.stamp(`
    ..q..
    qqqqq
    .qqq.
    .q.q.
  `, 5, 12);
  c.rect(1, 19, 2, 1, 'v').rect(13, 19, 2, 1, 'u');
  return c.text();
}

/** The lights on the fir: [x, y, letter], spread so that no two sit side by side. */
const firLights: [number, number, string][] = [[13, 9, 'y'], [18, 12, 'q'], [10, 15, 'q'], [20, 17, '*'], [14, 19, '9'], [7, 22, 'y'], [23, 23, 'q'], [16, 25, 'y'], [11, 28, '*'], [5, 30, 'q'], [21, 29, '9'], [26, 31, 'y'], [15, 32, 'q']];

// A fir in a red tub: three tiers of boughs with dark undersides and a thin lit rim, a
// golden star on top, and small coloured lights that glow after dusk.
function firArt(): string {
  const c = new Canvas(32, 44);
  // the tub and the trunk
  c.rect(14, 34, 4, 3, 'v').rect(17, 34, 1, 3, 'u');
  c.rect(9, 36, 14, 2, 'z').rect(22, 36, 1, 2, 'y').rect(10, 38, 12, 5, 'y').rect(10, 38, 1, 5, 'z').rect(21, 38, 1, 5, 'x').rect(10, 42, 12, 1, 'x');
  // the boughs: each tier widens downwards and ends in a ragged, shaded hem
  const tiers: [top: number, bottom: number, half0: number, half1: number][] = [[5, 14, 2, 8], [12, 24, 4, 11], [21, 34, 6, 14]];
  // from the bottom up, so each tier's shaded hem lies over the tier below
  for (const [top, bottom, half0, half1] of tiers.reverse()) {
    for (let y = top; y <= bottom; y++) {
      const half = Math.round(half0 + ((half1 - half0) * (y - top)) / (bottom - top));
      c.rect(16 - half, y, half * 2, 1, 'h').px(16 - half, y, 'i');
      if (y >= bottom - 1) c.rect(16 - half, y, half * 2, 1, 'g');
    }
    // the hem: notches cut out of the bottom row, so it is ragged and never a wave
    for (const dx of [-half1 + 3, -half1 + 4, -2, 3, 4, half1 - 5]) c.px(16 + dx, bottom, '.');
    c.px(16 - half1, bottom, '.').px(16 + half1 - 1, bottom, '.');
  }
  c.px(14, 6, 'j').px(12, 13, 'j').px(9, 22, 'j');
  // the star
  c.stamp(`
    ..q..
    .qrq.
    qqrqp
    .qqp.
    .q.p.
  `, 14, 1);
  for (const [x, y, ch] of firLights) c.rect(x, y, 2, 2, ch);
  return c.text();
}
/** The fir's glow: its lights and the heart of its star, on an empty grid. */
function firGlow(): string {
  const c = new Canvas(32, 44);
  for (const [x, y, ch] of firLights) c.rect(x, y, 2, 2, ch);
  c.rect(16, 2, 1, 2, 'r').px(15, 3, 'q').px(17, 3, 'q');
  return c.text();
}

/** The nursery and the parlour. */
export const nurseryProps: Record<string, PropDef> = {
  cradle: { id: 'cradle', sprite: outlined(cradleArt), footprint: { w: 1, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  'rocking-chair': {
    id: 'rocking-chair',
    sprite: outlined(rockingChairArt),
    footprint: { w: 1, h: 1 },
    seats: { seat: { x: 8, y: 2, dir: 'right' } },
  },
  'toy-chest': { id: 'toy-chest', sprite: outlined(toyChestArt()), footprint: { w: 1, h: 1 } },
  // the fir in a room, in a pot; the big one outdoors under snow is the winter pack's `fir-lights`
  'decorated-fir': {
    id: 'decorated-fir',
    sprite: outlined(firArt()),
    emissive: glow(firGlow(), { y: 'z', q: 'r', '*': '*', '9': 'f', r: 'r' }),
    footprint: { w: 2, h: 1 },
    lights: [{ dx: 16, dy: -22, radius: 48, slot: 'ochre.2', flicker: 0.1 }],
  },
};
