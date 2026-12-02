import { sprite } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import { ground } from '../terrain/ground';

// The farm's three grounds: a field of ripe wheat, ploughed furrows and a straw-strewn
// yard. No ink; every tile is a flat base with a few deliberate marks, and across the
// variants of one ground no two marks share a row and a column.

// ---------------------------------------------------------------------------------------
// Wheat: stands like tall grass, in sunny ochre.2. Three ears a tile: a pale, fat head
// on an orange stalk, some of them leaning.
// ---------------------------------------------------------------------------------------

const ear = sprite(`
  rr
  rr
  .p
  .p
`);
const earLean = sprite(`
  .rr
  rr.
  p..
  p..
`);
const earPair = sprite(`
  r..r
  r..r
  .pp.
`);

/** Ripe wheat, four looks. */
export const wheatTiles: Sprite[] = [
  ground('ochre.2', [ear, 2, 1], [earLean, 10, 4], [earPair, 4, 11]),
  ground('ochre.2', [earLean, 4, 5], [earPair, 10, 12], [ear, 12, 0]),
  ground('ochre.2', [earPair, 1, 3], [ear, 8, 7], [earLean, 12, 10]),
  ground('ochre.2', [ear, 6, 0], [earLean, 0, 9], [earPair, 9, 13]),
];

// ---------------------------------------------------------------------------------------
// Furrows: a ploughed field. Light earth (wood.2) in ridges 8 pixels apart: a broken pale
// crest on top of each ridge and a 2-pixel trough of wood.1 between two. The troughs sit
// on the same rows in every variant, so the furrows run on from tile to tile.
// ---------------------------------------------------------------------------------------

/** One tile of furrows; `a` and `b` are the crest marks of the upper and the lower ridge. */
function furrowTile(a: string, b: string): Sprite {
  const earth = 'wwwwwwwwwwwwwwww';
  const trough = 'vvvvvvvvvvvvvvvv';
  return sprite([earth, a, earth, earth, earth, trough, trough, earth, earth, b, earth, earth, earth, trough, trough, earth].join('\n'));
}

/** Ploughed furrows, four looks. */
export const furrowTiles: Sprite[] = [
  furrowTile('wwaaaawwwwwwwaaw', 'wwwwwwaaaaawwwww'),
  furrowTile('wwwwwwwwaaaaawww', 'aaawwwwwwwwwwaaa'),
  furrowTile('aaaaawwwwwwwwwww', 'wwwwwwwwwwaaaaww'),
  furrowTile('wwwwwaaawwwwwwww', 'wwwaaaaawwwwwwww'),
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
