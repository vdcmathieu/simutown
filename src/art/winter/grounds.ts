// The winter grounds: snow, trodden snow and ice. Flat, bright base colours with a few
// deliberate marks, and no ink. Priorities and which grounds may touch are in index.ts.
import { sprite } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import type { TerrainDef } from '../../core/types';
import { driftEdge, recolorFringe } from '../terrain/edges';
import { ground } from '../terrain/ground';
import { pondBank } from '../terrain/shores';

// ---------------------------------------------------------------------------------------
// Snow: flat steel.5. Eight variants with nought, one or two marks: the shaded lee of a
// small drift in steel.4, a hollow, a sky.2 glitter. No two marks share a row and a column.
// ---------------------------------------------------------------------------------------

const lee = sprite(`
  .444
  4...
`);
const leeLong = sprite(`
  ..444
  44...
`);
const hollow = sprite('44');
const glitter = sprite('f');
const glitter2 = sprite(`
  f.
  .f
`);

/** Fresh snow, eight looks. */
export const snowTiles: Sprite[] = [
  ground('steel.5', [lee, 2, 3], [glitter, 12, 10]),
  ground('steel.5', [hollow, 6, 12]),
  ground('steel.5'),
  ground('steel.5', [leeLong, 9, 6], [glitter2, 3, 13]),
  ground('steel.5', [glitter, 5, 1]),
  ground('steel.5', [lee, 11, 14]),
  ground('steel.5', [hollow, 1, 8], [glitter, 14, 4]),
  ground('steel.5'),
];

/** Snow drifting over lower ground in shallow tongues, closed by a line of shade. */
export const snowDrift = driftEdge('steel.5', 'steel.4');

// ---------------------------------------------------------------------------------------
// Trodden snow: a path packed down by boots, flat steel.4 with at most three marks: a
// lump of loose snow in steel.5, the heel of a boot in steel.3.
// ---------------------------------------------------------------------------------------

const lump = sprite(`
  .55
  555
`);
const lumpSmall = sprite('55');
const heel = sprite(`
  33
`);
const heelUp = sprite(`
  3
  3
`);

/** A trodden path, four looks. */
export const snowPathTiles: Sprite[] = [
  ground('steel.4', [lump, 2, 2], [heel, 10, 7], [lumpSmall, 6, 13]),
  ground('steel.4', [heelUp, 4, 5], [lump, 11, 11]),
  ground('steel.4', [lumpSmall, 9, 3], [heel, 2, 10]),
  ground('steel.4', [lump, 6, 8], [heelUp, 13, 1], [lumpSmall, 1, 14]),
];

// ---------------------------------------------------------------------------------------
// Ice: a frozen pond, flat sky.2. A tile carries one or two marks: a white skate-bright
// streak, a short sky.1 crack. It does not move.
// ---------------------------------------------------------------------------------------

const streak = sprite(`
  ..55
  55..
`);
const streakShort = sprite(`
  .5
  5.
`);
const crack = sprite(`
  9...
  .99.
  ...9
`);
const crackSmall = sprite(`
  .9
  9.
  9.
`);

/** Pond ice, five looks. */
export const iceTiles: Sprite[] = [
  ground('sky.2', [streak, 3, 3], [crackSmall, 11, 9]),
  ground('sky.2', [streakShort, 9, 6]),
  ground('sky.2', [crack, 5, 10], [streakShort, 13, 2]),
  ground('sky.2'),
  ground('sky.2', [streak, 8, 13], [streakShort, 2, 7]),
];

/**
 * The frozen pond's shore: the pond's own curved bank, with a snow lip, a pale shadow on
 * the ice under the north and west banks and a white rim of frost along the others.
 */
export const iceShore: NonNullable<TerrainDef['fringe']> = recolorFringe(pondBank!, {
  'moss.0': 'steel.3',
  'sky.0': 'sky.1',
  'sky.1': 'sky.2',
  'sky.2': 'steel.5',
});
