/**
 * The autumn pack: Willow Square's kind of town in October. Trees in ochre and brick with
 * their own lobe layouts, a bare tree, fallen leaves as a ground and as patches, leaf
 * piles, pumpkins, the harvest on a table, a bonfire of leaves and a rain puddle.
 *
 * Standing props are anchored at their bottom-left corner, [0, h]. The trees are the one
 * exception: like the built-in trees they are anchored so that the trunk stands on the
 * origin tile and the canopy overhangs its neighbours.
 */
import { recolor, type Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { turf } from '../terrain/edges';
import { appleBasket, pumpkin, pumpkinLantern, pumpkinLanternGlow, pumpkinPile, squashCrate } from './harvest-art';
import { acorns, fallenLeavesGold, fallenLeavesRed, leafLitterTiles, leafPile, rainPuddle } from './leaves-art';
import { bareTree } from './bare-tree-art';
import { autumnBush, berryBush } from './shrubs-art';
import { harvestTable } from './table-art';
import { autumnOak, goldenTree, orangeTree, redMaple } from './trees-art';
import { bonfireFrames, bonfireGlow, leafBarrow } from './yard-art';

/** A standing prop that blocks `w` tiles, starting at its origin tile. */
function standing(id: string, sprite: Sprite, w = 1, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite, footprint: { w, h: 1 }, ...extra };
}

/** A flat patch: part of the ground, walked over. */
function patch(id: string, sprite: Sprite): PropDef {
  return { id, sprite, flat: true };
}

const defs: PropDef[] = [
  // trees: the trunk tile is solid, people walk behind the canopy
  standing('tree-orange', orangeTree),
  standing('maple-red', redMaple),
  standing('tree-golden', goldenTree),
  standing('oak-autumn', autumnOak),
  standing('bare-tree', bareTree),
  // shrubs
  standing('bush-autumn', autumnBush),
  standing('berry-bush', berryBush, 2),
  // raked leaves: one drawing in three colours
  standing('leaf-pile', leafPile),
  standing('leaf-pile-red', recolor(leafPile, { 'ochre.0': 'brick.0', 'ochre.1': 'brick.1', 'ochre.2': 'brick.2' })),
  standing('leaf-pile-gold', recolor(leafPile, { 'ochre.0': 'ochre.1', 'ochre.1': 'ochre.2', 'ochre.2': 'ochre.3' })),
  // the harvest
  // one pumpkin on one tile, and a heap of five on two
  standing('pumpkin', pumpkin),
  standing('pumpkin-pile', pumpkinPile, 2),
  standing('pumpkin-lantern', pumpkinLantern, 1, {
    emissive: pumpkinLanternGlow,
    // a candle behind the face: a small, restless pool of light
    lights: [{ dx: 8, dy: -5, radius: 22, slot: 'ochre.2', flicker: 0.3 }],
    places: { front: { dx: 0, dy: 1 } },
  }),
  standing('apple-basket', appleBasket, 1, { places: { front: { dx: 0, dy: 1 } } }),
  standing('squash-crate', squashCrate),
  {
    id: 'harvest-table',
    sprite: harvestTable,
    footprint: { w: 2, h: 1 },
    // the goods rise above the table: cast the shadow from the table top
    castHeight: 17,
    // the table is too low to hide feet, so people stand in front of it or at its ends
    places: { front: { dx: 0, dy: 1 }, left: { dx: -1, dy: 0 }, right: { dx: 2, dy: 0 } },
  },
  // yard work
  standing('leaf-barrow', leafBarrow, 2, { places: { front: { dx: 0, dy: 1 }, handle: { dx: 2, dy: 0 } } }),
  {
    id: 'leaf-bonfire',
    sprite: bonfireFrames[0]!,
    // the flame's tip changes shape three times a second
    anim: { frames: bonfireFrames, fps: 3 },
    emissive: bonfireGlow,
    footprint: { w: 1, h: 1 },
    lights: [{ dx: 8, dy: -9, radius: 60, slot: 'ochre.2', flicker: 0.4 }],
    places: { front: { dx: 0, dy: 1 }, left: { dx: -1, dy: 0 }, right: { dx: 1, dy: 0 } },
  },
  // on the ground
  patch('fallen-leaves-red', fallenLeavesRed),
  patch('fallen-leaves-gold', fallenLeavesGold),
  patch('acorns', acorns),
  patch('rain-puddle', rainPuddle),
];

/** The props of the autumn pack, by id. */
export const autumnProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));

// Grounds. Priorities follow src/art/terrain/index.ts (dirt 0, cobble 1, road 2, soil 3,
// grass and meadow 4, tall-grass 5, water 6, sand 7, plank 8).
//
//   4  leaf-litter   the lawn strewn with fallen leaves. It shares the grass base and the
//                    turf edge, as meadow does, so it meets grass and meadow without an
//                    edge and may touch everything grass may touch.

/** The grounds of the autumn pack, by id. */
export const autumnTerrain: Record<string, TerrainDef> = {
  'leaf-litter': { id: 'leaf-litter', variants: leafLitterTiles, priority: 4, fringe: turf },
};
