import type { Slot } from '../../core/palette';
import { recolor } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { recolorFringe, turf } from '../terrain/edges';
import { duckHigh, duckLow, henPeck, henStand, pig, sheepGraze, sheepStand } from './animals-art';
import { cowFlick, cowStand } from './cow-art';
import { appleCrate, beehive, carrots, corn, orchardLadder, scarecrow } from './crops-art';
import { furrowTiles, strawYardTiles, wheatTiles } from './grounds';
import { farmGate, henHouse, silo } from './structures-art';
import { windmillFrames, windmillGlow } from './windmill-art';
import { handPump, hayRoll, haystack, milkChurns, waterTrough, wheelbarrow } from './yard-art';

// The farm pack: a working farm at the edge of town. Fields, animals and a yard.
//
// Grounds, and where they join the table "Which grounds may touch" of docs/STYLE.md:
//
//   0.5  straw-yard  bare earth with straw trodden in. No edge of its own: it has the
//                    colour of `dirt` and meets it without a seam. Everything above it
//                    draws its edge on it. May touch: grass kinds, dirt, soil, furrows,
//                    wheat, sand, plank; cobble and road end-on only, as for dirt.
//   3.5  furrows     a ploughed field. Crumbling lumps of earth closed by a wood.1 line,
//                    on straw-yard, dirt, cobble, road and soil; grass and wheat creep
//                    over it. May touch: grass kinds, wheat, straw-yard, dirt, soil,
//                    cobble, road, plank. Not water, basin or sand.
//   5.5  wheat       ripe wheat, standing above the lawn. The turf lumps in ochre.2,
//                    closed by ochre.1 where they face the light and ochre.0 where they
//                    face away, on everything below it. May touch: grass kinds, furrows,
//                    straw-yard, dirt, soil, cobble, road, plank. Not water, basin or
//                    sand: keep a tile of grass between a field and a pond.

const wheatEdge = recolorFringe(turf, { 'moss.2': 'ochre.2', 'moss.1': 'ochre.1', 'moss.0': 'ochre.0' });
const furrowEdge = recolorFringe(turf, { 'moss.2': 'wood.2', 'moss.1': 'wood.1', 'moss.0': 'wood.1' });

/** The farm's grounds: `wheat`, `furrows` and `straw-yard`. */
export const farmTerrain: Record<string, TerrainDef> = {
  'straw-yard': { id: 'straw-yard', variants: strawYardTiles, priority: 0.5 },
  furrows: { id: 'furrows', variants: furrowTiles, priority: 3.5, fringe: furrowEdge },
  wheat: { id: 'wheat', variants: wheatTiles, priority: 5.5, fringe: wheatEdge },
};

/** A brown hen from the white one: ginger feathers, a cream tail tip left out. */
const brownHen = (s: Sprite): Sprite => recolor(s, { 'steel.5': 'ochre.1', 'steel.4': 'ochre.0' });
const brownStand = brownHen(henStand);
const brownPeck = brownHen(henPeck);

/** A brown cow from the white one: a chestnut coat with cream patches. */
const brownCow = (s: Sprite): Sprite => recolor(s, { 'steel.5': 'wood.1', 'steel.4': 'wood.0', 'steel.1': 'cream.2' });
const brownCowStand = brownCow(cowStand);
const brownCowFlick = brownCow(cowFlick);

/** The beehive's paint in another colour: light, base and shade. */
const hivePaint = (light: Slot, base: Slot, shade: Slot): Sprite => recolor(beehive, { 'ochre.3': light, 'ochre.2': base, 'ochre.1': shade });

const front = { front: { dx: 0, dy: 1 } };

const defs: PropDef[] = [
  // the yard
  // the outdoor stack, with a peaked top; the heap of loose hay on a barn floor is the interior kit's `hay-heap`
  { id: 'haystack', sprite: haystack, footprint: { w: 2, h: 1 } },
  { id: 'hay-roll', sprite: hayRoll, footprint: { w: 2, h: 1 } },
  { id: 'wheelbarrow', sprite: wheelbarrow, footprint: { w: 2, h: 1 }, places: { handle: { dx: 2, dy: 0 } } },
  { id: 'water-trough', sprite: waterTrough, footprint: { w: 2, h: 1 }, places: front },
  { id: 'hand-pump', sprite: handPump, footprint: { w: 1, h: 1 }, places: front },
  { id: 'milk-churns', sprite: milkChurns, footprint: { w: 1, h: 1 } },
  // animals: a hen and a duck are small enough to step round, so they block nothing
  { id: 'hen', sprite: henStand, anim: { frames: [henStand, henStand, henPeck, henStand], fps: 2 } },
  { id: 'hen-brown', sprite: brownStand, anim: { frames: [brownStand, brownPeck, brownStand, brownStand], fps: 2 } },
  { id: 'sheep', sprite: sheepStand, anim: { frames: [sheepStand, sheepGraze], fps: 0.5 }, footprint: { w: 1, h: 1 } },
  { id: 'pig', sprite: pig, footprint: { w: 2, h: 1 } },
  { id: 'cow', sprite: cowStand, anim: { frames: [cowStand, cowStand, cowStand, cowFlick], fps: 1 }, footprint: { w: 2, h: 1 } },
  { id: 'cow-brown', sprite: brownCowStand, anim: { frames: [brownCowStand, brownCowFlick, brownCowStand, brownCowStand], fps: 1 }, footprint: { w: 2, h: 1 } },
  // the duck floats on a `water` tile and bobs
  { id: 'duck', sprite: duckHigh, anim: { frames: [duckHigh, duckLow], fps: 1 }, castHeight: 0 },
  // the fields and the orchard
  { id: 'scarecrow', sprite: scarecrow, footprint: { w: 1, h: 1 }, places: front },
  { id: 'corn', sprite: corn, footprint: { w: 1, h: 1 } },
  { id: 'carrots', sprite: carrots, flat: true },
  { id: 'beehive', sprite: beehive, footprint: { w: 1, h: 1 }, places: front },
  { id: 'beehive-blue', sprite: hivePaint('sky.2', 'sky.1', 'sky.0'), footprint: { w: 1, h: 1 }, places: front },
  { id: 'beehive-red', sprite: hivePaint('brick.2', 'brick.1', 'brick.0'), footprint: { w: 1, h: 1 }, places: front },
  { id: 'apple-crate', sprite: appleCrate, footprint: { w: 1, h: 1 } },
  { id: 'orchard-ladder', sprite: orchardLadder, footprint: { w: 1, h: 1 } },
  // structures
  { id: 'hen-house', sprite: henHouse, footprint: { w: 2, h: 1 }, places: front },
  // The gate is the way through a fence, so it blocks nothing: whoever walks through passes
  // behind its leaf. Waist-high like the fence: the shadow is cast from the posts.
  { id: 'farm-gate', sprite: farmGate, castHeight: 12, places: { front: { dx: 0, dy: 1 }, back: { dx: 0, dy: -1 } } },
  { id: 'silo', sprite: silo, footprint: { w: 2, h: 1 } },
  {
    id: 'windmill',
    sprite: windmillFrames[0]!,
    // a quarter turn every two seconds
    anim: { frames: windmillFrames, fps: 2 },
    emissive: windmillGlow,
    lights: [{ dx: 24, dy: -33, radius: 20, ground: false }],
    footprint: { w: 3, h: 2 },
    places: { door: { dx: 1, dy: 1 } },
  },
];

/** The farm's props, by id. */
export const farmProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));

/** What the pack's props stand on, on the contact sheet. */
export const sheetBg: Slot = 'moss.2';
