/**
 * The garden pack: spring and high summer in a formal garden. Blossom trees, roses,
 * clipped green and pale gravel, with the strongest colours of the town in its flowers.
 *
 * Every sprite is anchored at its bottom-left corner, [0, h]. A tree's trunk stands on
 * the left tile of its sprite, the origin tile, and its canopy spreads to the right.
 *
 * Grounds, by priority (see src/art/terrain/index.ts for the built-in ones):
 *
 *   4    petal-lawn     the lawn under fallen blossom. Same base and turf edge as `grass`
 *                       and `meadow`, so it meets those two without an edge, and it may
 *                       touch everything they touch.
 *   4.5  garden-gravel  a raked path. Above the lawn, so its edge stays a clipped straight
 *                       line: the lawn's cut side, dark where it shades the path (north and
 *                       west), lighter where the sun reaches it. It may touch `grass`,
 *                       `meadow`, `petal-lawn`, `tall-grass`, `basin` (the stone rim lies
 *                       on the gravel) and `plank`. Keep a tile of lawn between gravel
 *                       and any paving, soil, sand or pond.
 */
import type { Slot } from '../../core/palette';
import type { Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { straightEdge, turf } from '../terrain/edges';
import { gravelTiles, petalLawnTiles } from './grounds';
import { roseArch, roseArchEnd, roseTrellis } from './arch';
import { glasshouse, glasshouseGlow } from './glasshouse';
import { hydrangea, hydrangeaPink, lavender, roseBush, roseBushPink, roseBushYellow, sunflowers, topiaryBall, topiaryCone } from './greens';
import { butterflyFrames, daffodils, peonies, petals } from './patches';
import { lemonTree, wateringCan } from './pots';
import { birdBath, gardenStatue, stoneUrn, sundial } from './stone';
import { blossomTree, blossomTreeWhite, lilac } from './trees';

/** A standing prop that blocks `w` tiles, starting at its origin tile. */
function standing(id: string, sprite: Sprite, w = 1): PropDef {
  return { id, sprite, footprint: { w, h: 1 } };
}

/** A flat patch: part of the ground, walked over. */
function patch(id: string, sprite: Sprite): PropDef {
  return { id, sprite, flat: true };
}

const defs: PropDef[] = [
  // blossom: the trunk tile is solid, people walk behind the canopy
  standing('blossom-tree', blossomTree),
  standing('blossom-tree-white', blossomTreeWhite),
  standing('lilac', lilac, 2),
  // clipped green, in terracotta pots
  standing('topiary-ball', topiaryBall),
  standing('topiary-cone', topiaryCone),
  // flowering shrubs; the roses are one drawing in three colours
  standing('rose-bush', roseBush),
  standing('rose-bush-pink', roseBushPink),
  standing('rose-bush-yellow', roseBushYellow),
  standing('hydrangea', hydrangea),
  standing('hydrangea-pink', hydrangeaPink),
  standing('lavender', lavender),
  standing('sunflowers', sunflowers),
  // stone; the bath and the sundial have a place to stand and look
  { ...standing('bird-bath', birdBath), places: { front: { dx: 0, dy: 1 } } },
  { ...standing('sundial', sundial), places: { front: { dx: 0, dy: 1 } } },
  standing('stone-urn', stoneUrn),
  { ...standing('garden-statue', gardenStatue), places: { front: { dx: 0, dy: 1 } } },
  // climbing roses. The arch is two pieces: `rose-arch` at (x, y) and `rose-arch-end` at
  // (x + 2, y). Only the posts are solid, and `rose-arch.under` is the tile between them.
  { ...standing('rose-arch', roseArch), places: { under: { dx: 1, dy: 0 } } },
  standing('rose-arch-end', roseArchEnd),
  standing('rose-trellis', roseTrellis, 2),
  // the glasshouse: its panes glow at dusk, and `glasshouse.door` is the tile before its door
  {
    id: 'glasshouse',
    sprite: glasshouse,
    emissive: glasshouseGlow,
    footprint: { w: 3, h: 2 },
    lights: [
      { dx: 10, dy: -18, radius: 32 },
      { dx: 38, dy: -18, radius: 32 },
    ],
    places: { door: { dx: 1, dy: 1 } },
  },
  // pots and tools
  standing('potted-lemon', lemonTree),
  standing('watering-can', wateringCan),
  // butterflies: no footprint and no shadow, a slow flutter
  { id: 'butterflies', sprite: butterflyFrames[0]!, anim: { frames: butterflyFrames, fps: 3 }, castHeight: 0 },
  // flat patches
  patch('daffodils', daffodils),
  patch('peonies', peonies),
  patch('petals', petals),
];

/** The props of the garden pack, by id. */
export const gardenProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));

/** The grounds of the garden pack, by id. */
export const gardenTerrain: Record<string, TerrainDef> = {
  'petal-lawn': { id: 'petal-lawn', variants: petalLawnTiles, priority: 4, fringe: turf },
  'garden-gravel': { id: 'garden-gravel', variants: gravelTiles, priority: 4.5, fringe: straightEdge('moss.0', 'moss.1') },
};

/** What the pack's props stand on, on the contact sheet. */
export const sheetBg: Slot = 'moss.2';

/** Pieces whose outline is left open on a side, to join the next piece. */
export const openSides: Record<string, ('top' | 'left' | 'right')[]> = {
  'rose-arch': ['right'],
  'rose-arch-end': ['left'],
};

