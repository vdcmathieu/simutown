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
import { recolor } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { straightEdge } from '../terrain/edges';
import { balloonFrames, kiteFrames } from './air-art';
import { bunting, lanternGlow, lanternString, poleLeft, poleRight } from './festoon-art';
import { blanket, picnicTable } from './picnic-art';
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
    // the low end is sat on from the front; the high end's rider sits behind the plank, 9 px up
    seats: { left: { x: 6, y: 1, dir: 'right' }, right: { x: 42, y: -9, dir: 'left' } },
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
    places: {
      'back-left': { dx: 0, dy: -1 },
      'back-right': { dx: 1, dy: -1 },
      'front-left': { dx: 0, dy: 1 },
      'front-right': { dx: 1, dy: 1 },
    },
    // behind the board, a sitter faces us and the board hides their lap; in front, they
    // sit on the near bench with their back to us
    seats: {
      'back-left': { x: 8, y: -16 },
      'back-right': { x: 24, y: -16 },
      'front-left': { x: 8, y: 2, dir: 'up' },
      'front-right': { x: 24, y: 2, dir: 'up' },
    },
  },
  // In the air: nothing on the ground, and no shadow under it.
  kite: { id: 'kite', sprite: kiteFrames[0]!, anim: { frames: kiteFrames, fps: 2 }, castHeight: 0 },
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
};
