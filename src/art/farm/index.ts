import type { Slot } from '../../core/palette';
import { recolor } from '../../core/sprite';
import type { Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { recolorFringe, turf } from '../terrain/edges';
import { duckHigh, duckLow, henPeck, henStand, pig, sheepGraze, sheepStand } from './animals-art';
import { furrowTiles, strawYardTiles, wheatTiles } from './grounds';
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

const front = { front: { dx: 0, dy: 1 } };

const defs: PropDef[] = [
  // the yard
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
  { id: 'pig', sprite: pig, footprint: { w: 1, h: 1 } },
  // the duck floats on a `water` tile and bobs
  { id: 'duck', sprite: duckHigh, anim: { frames: [duckHigh, duckLow], fps: 1 }, castHeight: 0 },
];

/** The farm's props, by id. */
export const farmProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));

/** What the pack's props stand on, on the contact sheet. */
export const sheetBg: Slot = 'moss.2';
