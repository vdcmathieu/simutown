/**
 * The camp pack: the woods outside town. A sunlit clearing with tents and a fire, a trail,
 * big stones and a few forest animals.
 *
 * Every sprite is anchored at its bottom-left corner, [0, h] (see `up` in kit.ts), and
 * footprints cover only the ground a prop really stands on.
 *
 * The two grounds, and where they join the table of docs/STYLE.md:
 *
 *   0.5  forest-floor  needles and leaf mould on bare earth. Above dirt, on which it strews
 *                      a few stray needles; below everything else, so grass creeps over it
 *                      with the turf edge. May touch: grass kinds, dirt, scree, plank.
 *   1.5  scree         pale broken rock. A rubble edge on forest-floor, dirt and cobble;
 *                      grass creeps over it. May touch: grass kinds, forest-floor, dirt,
 *                      cobble, plank.
 *
 * Keep a tile of grass between either of them and water, sand, soil or road.
 */
import type { Slot } from '../../core/palette';
import type { Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { fir, firSmall } from './firs-art';
import { boulderMossy, cairn, caveMouth } from './stone-art';
import { birch, deadTree, hollowTree } from './trees-art';
import { forestFloorTiles, rubble, screeTiles, strayNeedles } from './ground';

/** A standing prop that blocks `w` tiles, starting at its origin tile. */
function standing(id: string, sprite: Sprite, w = 1, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite, footprint: { w, h: 1 }, ...extra };
}

const defs: PropDef[] = [
  standing('fir', fir),
  standing('fir-small', firSmall),
  standing('birch', birch),
  standing('dead-tree', deadTree),
  standing('hollow-tree', hollowTree, 2),
  standing('boulder-mossy', boulderMossy, 2),
  // the crag is two tiles deep; people walk in at the arch, on its middle tile
  { id: 'cave-mouth', sprite: caveMouth, footprint: { w: 3, h: 2 }, places: { door: { dx: 1, dy: 1 } } },
  standing('cairn', cairn, 1, { places: { front: { dx: 0, dy: 1 } } }),
];

/** The props of the camp pack, by id. */
export const campProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));

/** The grounds of the camp pack, by id. */
export const campTerrain: Record<string, TerrainDef> = {
  'forest-floor': { id: 'forest-floor', variants: forestFloorTiles, priority: 0.5, fringe: strayNeedles },
  scree: { id: 'scree', variants: screeTiles, priority: 1.5, fringe: rubble },
};

/** What the pack's props stand on, on the contact sheet: the grass of the clearing. */
export const sheetBg: Slot = 'moss.2';
