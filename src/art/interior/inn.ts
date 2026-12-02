// The inn: a bunk bed along the wall, a coat stand, an upright piano and its stool, and a
// candle on a small round table.
import type { PropDef } from '../../core/types';
import { Canvas, glow, outlined, WOOD } from './draw';

// A bunk bed seen from its long side: two berths between four posts, a ladder at the
// right. The top berth is above eye level, so only its side shows, with the pillow over
// the rail; the lower berth shows its top.
function bunkBedArt(): string {
  const c = new Canvas(32, 40);
  // the top berth: pillow and blanket over the rail, the mattress side, the frame board
  c.rect(4, 5, 8, 3, 'c').rect(4, 7, 8, 1, 'b').rect(13, 6, 15, 2, 'e').rect(13, 6, 15, 1, '5');
  c.rect(3, 8, 26, 2, 'w').rect(3, 9, 26, 1, 'v');
  c.rect(3, 10, 26, 4, '5').rect(13, 10, 16, 4, 'e').rect(13, 13, 16, 1, 'd').rect(3, 13, 10, 1, '4');
  c.rect(3, 14, 26, 3, 'v').rect(3, 14, 26, 1, 'w').rect(3, 16, 26, 1, 'u');
  // the shade under it, then the lower berth: its top plane, its side, its frame
  c.rect(3, 17, 26, 3, 'u');
  c.rect(3, 20, 26, 6, '5').rect(4, 20, 8, 4, 'c').rect(4, 23, 8, 1, 'b').rect(13, 20, 16, 6, '7').rect(13, 20, 16, 1, '5');
  c.rect(3, 26, 26, 4, '5').rect(13, 26, 16, 4, '7').rect(13, 29, 16, 1, '6').rect(3, 29, 10, 1, '4').rect(3, 26, 10, 1, '4');
  c.rect(3, 30, 26, 4, 'v').rect(3, 30, 26, 1, 'w').rect(3, 33, 26, 1, 'u');
  // the posts, round on top
  c.rect(1, 2, 2, 37, 'w').rect(2, 3, 1, 36, 'v').rect(29, 2, 2, 37, 'v').rect(30, 3, 1, 36, 'u');
  // the ladder: two rails and four rungs, over everything
  c.rect(20, 9, 2, 29, 'w').rect(21, 9, 1, 29, 'v').rect(26, 9, 2, 29, 'v').rect(27, 9, 1, 29, 'u');
  for (const y of [12, 18, 24, 30]) c.rect(22, y, 4, 2, 'w').rect(22, y + 1, 4, 1, 'u');
  return c.text();
}

// A coat stand: a turned pole on three feet, a plum coat on one hook and a straw hat on another.
const coatStandArt = `
  ................
  .......wv.......
  ......wwvv......
  .......wv.......
  ..ee...wv..qqq..
  .eeeewwwvvqrqqp.
  .eeeed.wv.yyyyx.
  .eeeed.wvqqqqqp.
  .eeeed.wv.......
  .eeeed.wv.......
  .eeeed.wv.......
  .eeeed.wv.......
  .eeeed.wv.......
  .eeeed.wv.......
  .eeeed.wv.......
  .eeeed.wv.......
  .eeeed.wv.......
  .eeded.wv.......
  .dd.dd.wv.......
  .......wv.......
  .......wv.......
  .......wv.......
  .......wv.......
  .......wv.......
  .......wv.......
  .......wv.......
  .......wv.......
  ......wwvv......
  .....wwwwvv.....
  ....wwwwwvvv....
  ....vvvvvvuu....
  ................
`;

// An upright piano: a dark case, a sheet of music on its stand, the keyboard under a lip, two brass pedals.
function pianoArt(): string {
  const c = new Canvas(32, 35);
  c.rect(2, 1, 28, 1, 'w').rect(1, 2, 30, 2, 'v').rect(30, 2, 1, 2, 'u').rect(1, 4, 30, 1, 'u');
  c.rect(2, 5, 28, 11, 'v').rect(29, 5, 1, 11, 'u');
  c.rect(4, 7, 24, 7, 'u').rect(5, 8, 23, 6, 'v').rect(5, 13, 23, 1, 'w');
  // the music: a cream sheet with lines of notes
  c.rect(11, 6, 10, 8, 'c').rect(20, 6, 1, 8, 'b').rect(15, 6, 1, 8, 'b');
  for (const y of [8, 10, 12]) c.rect(12, y, 3, 1, '2').rect(17, y, 3, 1, '2');
  // the keyboard: a lip, white keys with black ones between, a front edge
  c.rect(1, 16, 30, 1, 'w').rect(1, 17, 30, 4, 'v').rect(30, 16, 1, 5, 'u');
  c.rect(3, 17, 26, 3, '5').rect(3, 19, 26, 1, '4');
  for (let x = 4; x < 28; x += 3) if ((x - 4) % 9 !== 6) c.rect(x, 17, 2, 2, '1');
  c.rect(1, 21, 30, 1, 'u');
  // the lower case, the pedals, the feet
  c.rect(2, 22, 28, 10, 'v').rect(29, 22, 1, 10, 'u');
  c.rect(4, 23, 24, 6, 'u').rect(5, 24, 23, 5, 'v').rect(5, 28, 23, 1, 'w');
  c.rect(13, 30, 2, 2, 'q').rect(17, 30, 2, 2, 'q').rect(14, 31, 1, 1, 'p').rect(18, 31, 1, 1, 'p');
  c.rect(2, 32, 28, 1, 'u').rect(2, 33, 4, 1, 'u').rect(26, 33, 4, 1, 'u');
  return c.text();
}

// The piano stool: a round red cushion on a turned leg with three feet.
function pianoStoolArt(): string {
  const c = new Canvas(16, 14);
  c.stamp(`
    ..zzzzzz..
    .zzzzzzzy.
    zzzzzzzzyy
    yyyyyyyyyx
    .xxxxxxxx.
  `, 3, 1);
  c.rect(7, 6, 2, 4, 'v').rect(8, 6, 1, 4, 'u');
  c.rect(4, 10, 8, 1, 'v').rect(3, 11, 3, 2, 'v').rect(3, 11, 1, 2, 'w').rect(10, 11, 3, 2, 'u').rect(7, 11, 2, 2, 'v');
  return c.text();
}

// A candle in a brass holder on a small round table. Its flame glows after dusk.
function candleTableArt(): string {
  const c = new Canvas(16, 27);
  c.stamp(`
    ..q..
    .qrq.
    .qrq.
    ..1..
    .ccb.
    .ccb.
    .ccb.
    .ccb.
    qqqqp
    .qpp.
  `, 5, 1);
  c.stamp(`
    ...wwwwwwww...
    .wwwwwwwwwwww.
    wwwwwwwwwwwwwv
    wwwwwwwwwwwwwv
    .vvvvvvvvvvvv.
    ..uuuuuuuuuu..
  `, 1, 10);
  c.rect(6, 16, 4, 7, 'v').rect(6, 16, 1, 7, 'w').rect(9, 16, 1, 7, 'u');
  c.rect(4, 23, 8, 1, 'v').rect(3, 24, 3, 2, 'v').rect(3, 24, 1, 2, 'w').rect(10, 24, 3, 2, 'u');
  return c.text();
}
/** The flame: the top three rows of the candle's art. */
const candleFlame = candleTableArt().split('\n').map((r, y) => (y < 4 ? r : '.'.repeat(r.length))).join('\n');

/** The inn. */
export const innProps: Record<string, PropDef> = {
  'bunk-bed': { id: 'bunk-bed', sprite: outlined(bunkBedArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  'coat-stand': { id: 'coat-stand', sprite: outlined(coatStandArt), footprint: { w: 1, h: 1 } },
  // no place of its own: the player sits on the piano stool, on the tile in front of it
  piano: { id: 'piano', sprite: outlined(pianoArt()), footprint: { w: 2, h: 1 } },
  'piano-stool': {
    id: 'piano-stool',
    sprite: outlined(pianoStoolArt()),
    footprint: { w: 1, h: 1 },
    // the player faces the piano, their back to the room, and sits behind the stool's base
    // line like someone on a bar stool: the cushion shows under them and the leg below
    seats: { seat: { x: 8, y: -10, dir: 'up' } },
  },
  'candle-table': {
    id: 'candle-table',
    sprite: outlined(candleTableArt()),
    emissive: glow(candleFlame, { q: 'q', r: 'r' }),
    footprint: { w: 1, h: 1 },
    lights: [{ dx: 8, dy: -24, radius: 34, slot: 'ochre.2', flicker: 0.2 }],
  },
};
