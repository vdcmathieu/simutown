/**
 * The grounds of downtown, `pavement` and `asphalt`, and the markings painted on the road.
 * No ink anywhere: the darkest line is steel.2.
 */
import { sprite, type Sprite } from '../../core/sprite';
import { TILE, type TerrainDef } from '../../core/types';
import { pin, straightEdge, upright } from '../terrain/edges';
import { ground } from '../terrain/ground';

type Fringe = NonNullable<TerrainDef['fringe']>;

// ---------------------------------------------------------------------------------------
// Pavement: long slabs in a running bond, steel.4 with steel.3 joints. Two courses cross
// every tile, on rows 7 and 15, so they run on from tile to tile; each look cuts its two
// courses at columns of its own, and no joint ever follows the edge of a tile.
// ---------------------------------------------------------------------------------------

/** A pavement tile: two courses of slabs, the upper one cut at column `upper`, the lower one at `lower`. */
function slab(upper: number, lower: number): Sprite {
  const joint = (x: number, y: number): boolean => y % 8 === 7 || x === (y < 8 ? upper : lower);
  return sprite(Array.from({ length: TILE }, (_, y) => Array.from({ length: TILE }, (_, x) => (joint(x, y) ? '3' : '4')).join('')).join('\n'));
}

const glint = sprite(`
  55
  5.
`);

/** Stamp a mark on a tile. */
function marked(s: Sprite, mark: Sprite, x: number, y: number): Sprite {
  const px = new Uint8Array(s.px);
  for (let my = 0; my < mark.h; my++) for (let mx = 0; mx < mark.w; mx++) if (mark.px[my * mark.w + mx]) px[(y + my) * TILE + x + mx] = mark.px[my * mark.w + mx]!;
  return { ...s, px };
}

/** The four looks of a pavement tile: their joints share no column, and one slab carries the glint. */
export const pavementLooks: Sprite[] = [slab(3, 11), slab(9, 1), slab(13, 6), marked(slab(5, 14), glint, 8, 2)];

// ---------------------------------------------------------------------------------------
// The kerb: pavement stands a step above the road. On the tiles around it, it draws a
// pale kerb stone, and on the south side the stone's shaded face below it.
// ---------------------------------------------------------------------------------------

const line = (ch: string): string => ch.repeat(TILE);
const kerbN = pin(sprite(`${line('2')}\n${line('5')}`), 'bl');
const kerbS = pin(sprite(`${line('5')}\n${line('2')}\n${line('2')}`), 'tl');
const kerbW = pin(upright(sprite(`${line('2')}\n${line('5')}`)), 'tr');
const kerbE = pin(upright(sprite(`${line('5')}\n${line('2')}`)), 'tl');

/** The pavement's fringe on asphalt, cobble and dirt. */
export const kerb: Fringe = {
  n: kerbN,
  s: kerbS,
  w: kerbW,
  e: kerbE,
  ne: pin(sprite('22\n52'), 'bl'),
  nw: pin(sprite('22\n25'), 'br'),
  se: pin(sprite('52\n22\n22'), 'tl'),
  sw: pin(sprite('25\n22\n22'), 'tr'),
};

// ---------------------------------------------------------------------------------------
// Asphalt: a flat steel.3, lighter than any real road, with a fleck or a hairline crack.
// ---------------------------------------------------------------------------------------

const fleck = sprite('4');
const fleck2 = sprite('44');
const crack = sprite(`
  2.
  .2
`);

/** The four looks of an asphalt tile. */
export const asphaltLooks: Sprite[] = [
  ground('steel.3', [fleck2, 3, 4], [fleck, 11, 12]),
  ground('steel.3', [crack, 9, 6]),
  ground('steel.3', [fleck, 6, 10], [fleck2, 12, 2]),
  ground('steel.3'),
];

/** The road's own edge on cobble and dirt: a pale line where it faces the light, slate where it faces away. */
export const roadEdge: Fringe = straightEdge('steel.4', 'steel.2');

// ---------------------------------------------------------------------------------------
// Road markings, as flat props in steel.5 paint.
// ---------------------------------------------------------------------------------------

/** A dash of the centre line, 2 pixels thick, astride the lower edge of its tile. */
export const laneLineArt: Sprite = sprite(`
  ...5555555555...
  ...5555555555...
`, { anchor: [0, 1] });

/** A zebra crossing over one lane: two tiles wide, bars that run on into the next lane. */
export const zebraArt: Sprite = sprite(
  Array.from({ length: 16 }, (_, y) => (y % 8 >= 2 && y % 8 <= 5 ? `.${'5'.repeat(30)}.` : '.'.repeat(32))).join('\n'),
  { anchor: [0, 16] },
);

/** A parking bay for one car, two tiles long: three painted lines, open towards the road below. */
export const parkingBayArt: Sprite = sprite(
  Array.from({ length: 16 }, (_, y) => (y < 2 ? '5'.repeat(32) : `55${'.'.repeat(28)}55`)).join('\n'),
  { anchor: [0, 16] },
);
