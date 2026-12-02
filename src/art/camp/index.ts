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
import { recolor, type Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { deer, deerAlert, rabbit, rabbitEars } from './animals-art';
import { fir, firSmall } from './firs-art';
import { boulderMossy, cairn, caveMouth } from './stone-art';
import { backpack, canoe, sleepingBag, tent } from './tent-art';
import { campfireAshes, campfireFrames, campfireGlow, campLantern, campLanternGlow, cookingPot, logSeat } from './fire-art';
import { birch, deadTree, hollowTree } from './trees-art';
import { choppingBlock, fallenTrunk, trailSign, woodpile } from './wood-art';
import { forestFloorTiles, rubble, screeTiles, strayNeedles } from './ground';

/** A standing prop that blocks `w` tiles, starting at its origin tile. */
function standing(id: string, sprite: Sprite, w = 1, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite, footprint: { w, h: 1 }, ...extra };
}

/** A tent in another cloth: the lit slope in `light`, the front in `base`, the far slope and the seams in `dark`. */
function tentIn(id: string, light: Slot, base: Slot, dark: Slot): PropDef {
  const cloth = recolor(tent, { 'brick.2': light, 'brick.1': base, 'brick.0': dark });
  // two tiles deep; the mouth is on the middle tile, and `door` is the tile in front of it
  return { id, sprite: cloth, footprint: { w: 3, h: 2 }, places: { door: { dx: 1, dy: 1 } } };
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
  // the camp
  tentIn('tent', 'brick.2', 'brick.1', 'brick.0'),
  tentIn('tent-blue', 'sky.2', 'sky.1', 'sky.0'),
  tentIn('tent-yellow', 'ochre.3', 'ochre.2', 'ochre.1'),
  // two tones of teal: the front takes the light one, and the seams mark it off from the lit slope
  tentIn('tent-teal', 'teal.1', 'teal.1', 'teal.0'),
  // the fireside
  {
    id: 'campfire',
    sprite: campfireFrames[0]!,
    anim: { frames: campfireFrames, fps: 4 },
    emissive: campfireGlow,
    footprint: { w: 1, h: 1 },
    // a low, orange light that jumps about: the one strongly flickering light in the pack
    lights: [{ dx: 8, dy: -8, radius: 60, slot: 'ochre.1', flicker: 0.45 }],
    places: { front: { dx: 0, dy: 1 }, back: { dx: 0, dy: -1 }, left: { dx: -1, dy: 0 }, right: { dx: 1, dy: 0 } },
  },
  standing('campfire-ashes', campfireAshes, 1, { places: { front: { dx: 0, dy: 1 } } }),
  standing('cooking-pot', cookingPot, 1, { places: { front: { dx: 0, dy: 1 } } }),
  standing('camp-lantern', campLantern, 1, {
    emissive: campLanternGlow,
    lights: [{ dx: 8, dy: -8, radius: 34, flicker: 0.15 }],
  }),
  {
    id: 'log-seat',
    sprite: logSeat,
    footprint: { w: 2, h: 1 },
    places: { left: { dx: 0, dy: 1 }, right: { dx: 1, dy: 1 } },
    // feet land 2 px in front of the base line, so the sitter is drawn over the log
    seats: { left: { x: 8, y: 2 }, right: { x: 24, y: 2 } },
  },
  standing('backpack', backpack),
  standing('canoe', canoe, 3, { places: { front: { dx: 1, dy: 1 } } }),
  { id: 'sleeping-bag', sprite: sleepingBag, flat: true },
  // along the trail
  standing('trail-sign', trailSign, 1, { places: { front: { dx: 0, dy: 1 } } }),
  standing('woodpile', woodpile, 2),
  standing('chopping-block', choppingBlock, 1, { places: { front: { dx: 0, dy: 1 } } }),
  {
    id: 'fallen-trunk',
    sprite: fallenTrunk,
    footprint: { w: 3, h: 1 },
    places: { left: { dx: 1, dy: 1 }, right: { dx: 2, dy: 1 } },
    // two can sit on it, clear of the sawn end
    seats: { left: { x: 24, y: 2 }, right: { x: 40, y: 2 } },
  },
  // animals: mostly still, with a twitch every two seconds
  { id: 'deer', sprite: deer, anim: { frames: [deer, deer, deer, deerAlert], fps: 2 }, footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  { id: 'rabbit', sprite: rabbit, anim: { frames: [rabbit, rabbit, rabbitEars, rabbit, rabbitEars], fps: 2 }, footprint: { w: 1, h: 1 } },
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
