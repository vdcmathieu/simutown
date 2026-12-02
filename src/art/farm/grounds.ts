import { sprite } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import { ground } from '../terrain/ground';

// The farm's three grounds: a field of ripe wheat, ploughed furrows and a straw-strewn
// yard. No ink; every tile is a flat base with a few deliberate marks, and across the
// variants of one ground no two marks share a row and a column.

// ---------------------------------------------------------------------------------------
// Wheat: stands like tall grass, in sunny ochre.2. Three ears a tile, each a pale head of
// grains in two tiers on an orange stalk; one of the three leans.
// ---------------------------------------------------------------------------------------

const ear = sprite(`
  .r.
  rrr
  .r.
  rrr
  .p.
  .p.
`);
const earLean = sprite(`
  ..r.
  .rrr
  .r..
  rrr.
  .p..
  p...
`);
const earShort = sprite(`
  .r.
  rrr
  .p.
  .p.
`);

/** Ripe wheat, four looks. */
export const wheatTiles: Sprite[] = [
  ground('ochre.2', [ear, 1, 0], [earLean, 9, 3], [earShort, 4, 10]),
  ground('ochre.2', [earLean, 3, 4], [earShort, 11, 11], [ear, 12, 1]),
  ground('ochre.2', [earShort, 0, 5], [ear, 7, 7], [earLean, 11, 9]),
  ground('ochre.2', [ear, 5, 1], [earLean, 0, 9], [earShort, 9, 12]),
];

// ---------------------------------------------------------------------------------------
// Furrows: a ploughed field. Light earth (wood.2) in ridges 8 pixels apart, with a
// 2-pixel trough of wood.1 between two and a short pale crest on some ridges. A trough
// enters and leaves every tile on the same two rows and wobbles by a pixel in between, so
// the furrows run on from tile to tile and still look ploughed by hand, not ruled.
// ---------------------------------------------------------------------------------------

const EARTH = 'wwwwwwwwwwwwwwww';
// The four rows of a trough: straight, dipping in the middle, and rising near the right.
const STRAIGHT = [EARTH, 'vvvvvvvvvvvvvvvv', 'vvvvvvvvvvvvvvvv', EARTH];
const DIP = [EARTH, 'vvvvvwwwwwwwvvvv', 'vvvvvvvvvvvvvvvv', 'wwwwwvvvvvvvwwww'];
const RISE = ['wwwwwwwwvvvvvwww', 'vvvvvvvvvvvvvvvv', 'vvvvvvvvwwwwwvvv', EARTH];
const DIP_LEFT = [EARTH, 'vwwwwwvvvvvvvvvv', 'vvvvvvvvvvvvvvvv', 'wvvvvvwwwwwwwwww'];

/** One tile of furrows: two ridges, each a crest row and the trough below it. */
function furrowTile(crestA: string, troughA: string[], crestB: string, troughB: string[]): Sprite {
  return sprite([EARTH, crestA, EARTH, EARTH, ...troughA, EARTH, crestB, EARTH, EARTH, ...troughB].join('\n'));
}

/** Ploughed furrows, four looks. */
export const furrowTiles: Sprite[] = [
  furrowTile('wwaaaawwwwwwwwww', DIP, 'wwwwwwwwwaaawwww', STRAIGHT),
  furrowTile(EARTH, STRAIGHT, 'aaawwwwwwwwwwwww', RISE),
  furrowTile('wwwwwwwwwwaaaaww', DIP_LEFT, EARTH, DIP),
  furrowTile('wwwwwaaawwwwwwww', RISE, 'wwwwwwwwwwwwaaaw', DIP_LEFT),
];

// ---------------------------------------------------------------------------------------
// Straw yard: bare earth (cream.0, the footpath's colour) with straw trodden into it:
// short pale and yellow stalks lying every which way, four a tile.
// ---------------------------------------------------------------------------------------

const strawFlat = sprite('rrr');
const strawUp = sprite(`
  ..r
  .r.
  r..
`);
const strawDown = sprite(`
  q..
  .q.
  ..q
`);
const strawShort = sprite('qq');
const chaff = sprite(`
  r.
  .r
`);

/** A straw-strewn yard, four looks. */
export const strawYardTiles: Sprite[] = [
  ground('cream.0', [strawFlat, 1, 2], [strawDown, 9, 4], [strawUp, 4, 9], [strawShort, 12, 13]),
  ground('cream.0', [strawUp, 11, 0], [strawShort, 3, 5], [strawFlat, 8, 10], [chaff, 1, 12]),
  ground('cream.0', [strawDown, 2, 6], [chaff, 13, 3], [strawFlat, 6, 1], [strawUp, 10, 12]),
  ground('cream.0', [strawShort, 6, 14], [strawUp, 0, 3], [strawDown, 12, 7], [chaff, 6, 8]),
];
