/**
 * The fair: the park on a fair day. A playground, picnics, a market of coloured stalls,
 * bunting and paper lanterns, a bandstand and a maypole: the brightest colours in town.
 *
 * Every prop is anchored at its bottom-left corner, [0, h] (see PropDef in core/types).
 *
 * The new ground:
 *
 *   4.5  lawn-striped   a mown lawn in stripes; a trimmed moss.1 line on what lies below it
 *
 * `lawn-striped` joins the "grass kinds" row of the table in docs/STYLE.md, between `grass`
 * (4) and `tall-grass` (5). It may touch `grass` and `meadow` (its trimmed edge is drawn
 * on them) and, like a lawn with a cut edge, `cobble`, `road`, `dirt`, `soil` and `plank`.
 * Keep a tile of grass between it and `tall-grass`, `water`, `basin` and `sand`.
 */
import type { Slot } from '../../core/palette';
import { recolor } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { streetProps } from '../street';
import { straightEdge } from '../terrain/edges';
import { balloonFrames, kiteFrames } from './air-art';
import { carouselFrames, carouselGlow } from './carousel-art';
import { bunting, lanternGlow, lanternString, poleLeft, poleRight } from './festoon-art';
import { foodCart, stall } from './market-art';
import { blanket, picnicTable } from './picnic-art';
import { bandstand, bandstandFloor, maypole } from './green-art';
import { cheeseGoods, clothDrape, clothGoods, flowerGoods, toyGoods } from './goods-art';
import { paste } from './kit';
import { stripedLawnTiles } from './ground-art';
import { sandpit, seesaw, slide, swingSet } from './playground-art';

/** What the fair's props stand on, on the contact sheet: the lawn. */
export const sheetBg = 'moss.2' as const;

/**
 * Sides where a piece's string runs to the edge of its box, to join the next piece. A run
 * is `bunting-pole-left`, any number of `bunting` or `lantern-string` spans (each two
 * tiles wide), then `bunting-pole-right`.
 */
export const openSides: Record<string, ('top' | 'left' | 'right')[]> = {
  'bunting-pole-left': ['right'],
  'bunting-pole-right': ['left'],
  bunting: ['left', 'right'],
  'lantern-string': ['left', 'right'],
};

const redBlanket = blanket();

/** A picnic blanket: flat, two tiles wide, with a place to sit at each end. */
function picnicBlanket(id: string, s = redBlanket): PropDef {
  return { id, sprite: s, flat: true, places: { left: { dx: 0, dy: 0 }, right: { dx: 1, dy: 0 } } };
}

/** A market stall with the built-in stall's places: `front` for the customer, `vendor` behind the counter. */
function marketStall(id: string, sprite: PropDef['sprite']): PropDef {
  return { id, sprite, footprint: { w: 3, h: 1 }, places: { front: { dx: 1, dy: 1 }, vendor: { dx: 1, dy: -1 } } };
}

const bench = streetProps.bench!;

/** The built-in bench under a coat of paint: the same seats and places. */
function paintedBench(id: string, light: Slot, base: Slot, shade: Slot): PropDef {
  return { ...bench, id, sprite: recolor(bench.sprite, { 'wood.2': light, 'wood.1': base, 'wood.0': shade }) };
}

/** The fair's grounds. */
export const fairTerrain: Record<string, TerrainDef> = {
  'lawn-striped': { id: 'lawn-striped', variants: stripedLawnTiles, priority: 4.5, fringe: straightEdge('moss.1', 'moss.1') },
};

/** The fair's props, by id. */
export const fairProps: Record<string, PropDef> = {
  'swing-set': {
    id: 'swing-set',
    sprite: swingSet(),
    footprint: { w: 3, h: 1 },
    places: { left: { dx: 0, dy: 1 }, right: { dx: 2, dy: 1 } },
    // feet land in front of the base line, so the sitter is drawn over the seat
    seats: { left: { x: 15, y: 1 }, right: { x: 33, y: 1 } },
  },
  slide: {
    id: 'slide',
    sprite: slide(),
    footprint: { w: 3, h: 1 },
    places: { ladder: { dx: 0, dy: 1 }, foot: { dx: 3, dy: 0 } },
  },
  seesaw: {
    id: 'seesaw',
    sprite: seesaw(),
    footprint: { w: 3, h: 1 },
    castHeight: 8,
    places: { left: { dx: -1, dy: 0 }, right: { dx: 3, dy: 0 } },
    // the low end is sat on from the front; the high end's rider sits behind the plank, 12 px up
    seats: { left: { x: 6, y: 1, dir: 'right' }, right: { x: 42, y: -12, dir: 'left' } },
  },
  sandpit: {
    id: 'sandpit',
    sprite: sandpit(),
    flat: true,
    places: { left: { dx: 0, dy: 0 }, right: { dx: 1, dy: -1 } },
  },
  'picnic-blanket': picnicBlanket('picnic-blanket'),
  'picnic-blanket-blue': picnicBlanket('picnic-blanket-blue', recolor(redBlanket, { 'brick.0': 'sky.0', 'brick.1': 'sky.1', 'brick.2': 'sky.2' })),
  'picnic-blanket-yellow': picnicBlanket('picnic-blanket-yellow', recolor(redBlanket, { 'brick.0': 'ochre.1', 'brick.1': 'ochre.2', 'brick.2': 'ochre.3' })),
  'picnic-blanket-pink': picnicBlanket('picnic-blanket-pink', recolor(redBlanket, { 'brick.0': 'rose.0', 'brick.1': 'rose.0', 'brick.2': 'rose.1' })),
  'picnic-table': {
    id: 'picnic-table',
    sprite: picnicTable,
    footprint: { w: 2, h: 1 },
    castHeight: 12,
    places: { 'back-left': { dx: 0, dy: -1 }, 'back-right': { dx: 1, dy: -1 } },
    // on the far bench a sitter faces us and the board hides their lap; the near bench is
    // set dressing: one prop cannot be drawn both behind and in front of a sitter
    seats: { 'back-left': { x: 8, y: -16 }, 'back-right': { x: 24, y: -16 } },
  },
  // In the air: nothing on the ground, and no shadow under it.
  // Its flyer stands on the kite's own tile, facing right (pose `wave`): the line ends in their hand.
  kite: { id: 'kite', sprite: kiteFrames[0]!, anim: { frames: kiteFrames, fps: 2 }, castHeight: 0, places: { flyer: { dx: 0, dy: 0 } } },
  balloons: {
    id: 'balloons',
    sprite: balloonFrames[0]!,
    anim: { frames: balloonFrames, fps: 2 },
    footprint: { w: 1, h: 1 },
    castHeight: 6,
    places: { front: { dx: 0, dy: 1 } },
  },
  'bunting-pole-left': { id: 'bunting-pole-left', sprite: poleLeft(), footprint: { w: 1, h: 1 } },
  'bunting-pole-right': { id: 'bunting-pole-right', sprite: poleRight(), footprint: { w: 1, h: 1 } },
  // Spans hang overhead: people walk under them, and they cast no shadow.
  bunting: { id: 'bunting', sprite: bunting(), castHeight: 0 },
  'lantern-string': {
    id: 'lantern-string',
    sprite: lanternString(),
    emissive: lanternGlow(),
    castHeight: 0,
    lights: [
      { dx: 8, dy: -32, radius: 22, slot: 'ochre.2', flicker: 0.1 },
      { dx: 24, dy: -32, radius: 22, slot: 'ochre.2', flicker: 0.1 },
    ],
  },
  carousel: {
    id: 'carousel',
    sprite: carouselFrames[0]!,
    anim: { frames: carouselFrames, fps: 3 },
    emissive: carouselGlow,
    footprint: { w: 3, h: 2 },
    castHeight: 40,
    lights: [
      { dx: 10, dy: -36, radius: 26, slot: 'ochre.2', flicker: 0.1 },
      { dx: 38, dy: -36, radius: 26, slot: 'ochre.2', flicker: 0.1 },
    ],
    places: { front: { dx: 1, dy: 1 }, left: { dx: -1, dy: 0 }, right: { dx: 3, dy: 0 } },
  },
  // The bandstand is two props on the same tile: lay `bandstand-floor` there first. The
  // players stand on the row behind the base line, on the floor, between the posts.
  bandstand: {
    id: 'bandstand',
    sprite: bandstand(),
    footprint: { w: 3, h: 1 },
    places: {
      front: { dx: 1, dy: 1 },
      stage: { dx: 1, dy: -1 },
      'stage-left': { dx: 0, dy: -1 },
      'stage-right': { dx: 2, dy: -1 },
    },
  },
  'bandstand-floor': { id: 'bandstand-floor', sprite: bandstandFloor(), flat: true },
  // Dancers stand at the ends, where the outer ribbons come down to hand height.
  maypole: {
    id: 'maypole',
    sprite: maypole(),
    footprint: { w: 3, h: 1 },
    castHeight: 30,
    places: { left: { dx: -1, dy: 0 }, right: { dx: 3, dy: 0 }, front: { dx: 1, dy: 1 } },
  },
  'stall-flowers': marketStall('stall-flowers', stall('rose.1', 'rose.0', flowerGoods)),
  'stall-cheese': marketStall('stall-cheese', stall('ochre.2', 'ochre.1', cheeseGoods)),
  // a length of cloth hangs over the front of the counter, between the pile and the post
  'stall-cloth': marketStall('stall-cloth', paste(stall('plum.1', 'plum.0', clothGoods), clothDrape, 30, 39)),
  'stall-toys': marketStall('stall-toys', stall('sky.1', 'sky.0', toyGoods)),
  'food-cart': {
    id: 'food-cart',
    sprite: foodCart(),
    footprint: { w: 2, h: 1 },
    castHeight: 22,
    places: { front: { dx: 0, dy: 1 }, vendor: { dx: 0, dy: -1 } },
  },
  'bench-red': paintedBench('bench-red', 'brick.2', 'brick.1', 'brick.0'),
  'bench-teal': paintedBench('bench-teal', 'teal.1', 'teal.1', 'teal.0'),
  'bench-white': paintedBench('bench-white', 'steel.5', 'steel.4', 'steel.3'),
};
