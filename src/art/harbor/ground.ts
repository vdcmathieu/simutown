import { sprite } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import type { Anim, TerrainDef } from '../../core/types';
import { driftEdge } from '../terrain/edges';
import { ground } from '../terrain/ground';

// ---------------------------------------------------------------------------------------
// The open sea: the pond's flat sky.1, as bright as the pond, with wavelets in place of
// the pond's straight ripples. A wavelet is a short arc of sky.2, the crest of a swell;
// each variant carries one or two, on rows and columns no other variant uses.
// ---------------------------------------------------------------------------------------

const crest = sprite(`
  .ffff.
  f....f
`);
const wavelet = sprite(`
  .ff.
  f..f
`);
const glint = sprite(`
  .5ff.
  f...f
`);

/** The four looks of a sea tile. */
export const seaLooks: Sprite[] = [
  ground('sky.1', [crest, 2, 3], [wavelet, 9, 11]),
  ground('sky.1', [crest, 7, 7]),
  ground('sky.1', [wavelet, 3, 12], [crest, 8, 1]),
  ground('sky.1', [glint, 4, 5]),
];

/** The same tile with every pixel moved `dx` right and `dy` down, wrapping at the sides. */
function roll(s: Sprite, dx: number, dy: number): Sprite {
  const px = new Uint8Array(s.px.length);
  for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) px[((y + dy) % s.h) * s.w + ((x + dx) % s.w)] = s.px[y * s.w + x]!;
  return { ...s, px };
}

/**
 * The swell: every wavelet rides a slow loop, 2 pixels along and 1 down and back, at 1.5
 * frames a second. Slower and rounder than the pond's sideways shimmer.
 */
export const seaSwell: Anim[] = seaLooks.map((s) => ({ frames: [s, roll(s, 1, 0), roll(s, 2, 1), roll(s, 1, 1)], fps: 1.5 }));

// ---------------------------------------------------------------------------------------
// The quay wall: the sea's edge against paving and lawn. A cap of pale stone, 3 pixels
// deep, runs round the water. Along the north bank we look at the wall's face: three rows
// of steel.3 with a joint or two, down to a sky.0 shadow at the waterline. The other banks
// show the cap only, with a sky.0 shadow (west) or a line of sky.2 foam (south, east).
// It is a wall, so its corners are square. No ink: the darkest line is steel.2.
// ---------------------------------------------------------------------------------------

const EMPTY = '................\n';

/** A north-bank strip: 8 blank rows, the cap, the face, the waterline. */
function northBank(cap: string, face: string): Sprite {
  return sprite(`${EMPTY.repeat(8)}2222222222222222
    ${cap.replace(/4/g, '5')}
    ${cap}
    ${cap}
    3333333333333333
    ${face}
    3333333333333333
    8888888888888888
  `);
}

/** A south-bank strip: foam, the cap, its far line. */
function southBank(cap: string): Sprite {
  return sprite(`
    ffffffffffffffff
    ${cap}
    ${cap}
    ${cap}
    2222222222222222
  ${EMPTY.repeat(11)}`);
}

/** 16 rows of one 16-pixel strip, with `joint` in its place on rows 7 and 15. */
function column(strip: string, joint: string): Sprite {
  return sprite(Array.from({ length: 16 }, (_, y) => (y % 8 === 7 ? joint : strip)).join('\n'));
}

/** The sea's fringe on cobble, road and the grass kinds. */
export const quayWall: NonNullable<TerrainDef['fringe']> = {
  n: [
    northBank('4444444344444443', '3333233333333323'),
    northBank('4443444444434444', '3333333332333333'),
    northBank('4444443444444344', '3233333333323333'),
  ],
  s: [southBank('4443444444434444'), southBank('4444444344444443')],
  w: column('...........25448', '...........23338'),
  e: column('f4442...........', 'f3332...........'),
  ne: sprite(`${EMPTY.repeat(8)}22222...........
    55552...........
    44442...........
    44442...........
    44442...........
    44442...........
    44442...........
    44442...........
  `),
  nw: sprite(`${EMPTY.repeat(8)}...........22222
    ...........25555
    ...........25444
    ...........25444
    ...........25444
    ...........25444
    ...........25444
    ...........25444
  `),
  se: sprite(`
    44442...........
    44442...........
    44442...........
    44442...........
    22222...........
  ${EMPTY.repeat(11)}`),
  sw: sprite(`
    ...........25444
    ...........25444
    ...........25444
    ...........25444
    ...........22222
  ${EMPTY.repeat(11)}`),
  // a tip of land with the sea to its south and west
  'in-ne': sprite(`${'f4442...........\n'.repeat(8)}f444222222222222
    f444555355555553
    f444444344444443
    f444444344444443
    3333333333333333
    3333233333333323
    3333333333333333
    8888888888888888
  `),
  // ... to its south and east
  'in-nw': sprite(`${'...........25448\n'.repeat(8)}2222222222225448
    5555555355555448
    4444444344445448
    4444444344445448
    3333333333333338
    3333233333332338
    3333333333333338
    8888888888888888
  `),
  // ... to its north and west
  'in-se': sprite(`
    ffffffffffffffff
    f444444434444444
    f444444434444444
    f444444434444444
    f444222222222222
  ${'f4442...........\n'.repeat(11)}`),
  // ... to its north and east
  'in-sw': sprite(`
    ffffffffffffffff
    4444444344444448
    4444444344444448
    4444444344444448
    2222222222225448
  ${'...........25448\n'.repeat(11)}`),
};

// ---------------------------------------------------------------------------------------
// Wet sand: the strip of beach the waves reach. Flat cream.0, the colour of the line that
// closes dry sand, with a darker streak, a sliver of standing water or a fleck of foam.
// ---------------------------------------------------------------------------------------

const streak = sprite('wwww');
const streakShort = sprite('ww');
const sheen = sprite(`
  .ff
  ff.
`);
const fleck = sprite('5');

/** The four looks of a wet-sand tile. */
export const wetSandLooks: Sprite[] = [
  ground('cream.0', [streak, 2, 3], [sheen, 10, 9]),
  ground('cream.0', [streakShort, 9, 13], [fleck, 4, 6]),
  ground('cream.0', [sheen, 4, 1], [streak, 8, 7]),
  ground('cream.0', [streakShort, 3, 14], [fleck, 12, 4]),
];

/** Wet sand runs into the sea in shallow tongues, closed by a white line of foam. */
export const surf = driftEdge('cream.0', 'steel.5');
