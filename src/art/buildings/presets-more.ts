/**
 * More built-in buildings: a farm, a harbour, a few more for the street, and a winter
 * village under snow. Each is a `makeBuilding` spec like those in presets.ts, and each has
 * a silhouette of its own: a width, a roof and a rooftop no other preset has.
 */
import type { BuildingSpec } from './spec';

/** The farm: red boards, thatch and logs. */
const farm: BuildingSpec[] = [
  // The barn: two storeys of red boards, a big braced door, a hay hatch, a vent on the ridge.
  {
    id: 'barn',
    width: 6,
    storeys: 2,
    wall: 'planks-red',
    roof: { form: 'gable', color: 'slate', height: 40 },
    door: { at: 3, style: 'barn', paint: 'red', lantern: 'both' },
    upperWindows: [{ at: 3, kind: 'hatch' }],
    turret: 'vent',
  },
  // The stable: boards under thatch, a half door with its top leaf open, a shut hatch.
  {
    id: 'stable',
    width: 5,
    wall: 'planks',
    roof: { form: 'gable', color: 'thatch', height: 40 },
    door: { at: 1.5, style: 'stable', paint: 'green', lantern: 'right' },
    windows: [{ at: 3.75, kind: 'hatch' }],
  },
  // A thatched cottage: a round haystack of a roof on white plaster.
  {
    id: 'cottage-thatch',
    width: 4,
    wall: 'plaster',
    roof: { form: 'hip', color: 'thatch', height: 40 },
    door: { at: 2.5, style: 'plain', paint: 'green' },
    windows: [{ at: 1, box: true }],
    chimney: true,
  },
  // A log cabin: round logs, a green roof, red shutters.
  {
    id: 'log-cabin',
    width: 4,
    wall: 'log',
    roof: { form: 'gable', color: 'green', height: 42 },
    door: { at: 2.5, style: 'plain', paint: 'wood' },
    windows: [{ at: 1.15, lit: 'curtains' }],
    chimney: true,
  },
  // The granary: a small stone store under thatch, an ear of wheat on its sign.
  {
    id: 'granary',
    width: 4,
    wall: 'stone',
    roof: { form: 'gable', color: 'thatch', height: 40 },
    door: { at: 1.5, style: 'plain', paint: 'wood', lantern: 'right' },
    sign: { icon: 'wheat', at: 3 },
  },
];

/** The harbour: blue wash, teal tiles, board sheds. */
const harbour: BuildingSpec[] = [
  // The fishmonger: a narrow blue-washed house with a fish on its sign.
  {
    id: 'fishmonger',
    width: 4,
    storeys: 2,
    wall: 'blue',
    roof: { form: 'gable', color: 'teal', height: 38 },
    door: { at: 1.5, style: 'shop', paint: 'red' },
    windows: [{ at: 3 }],
    upperWindows: [{ at: 3, shutters: 'blue', lit: 'curtains' }],
    awning: { color: 'teal', from: 0.75, to: 3.5 },
    sign: { icon: 'fish', at: 1.5 },
  },
  // The boathouse: a board shed with a wide door for the boats and an anchor on the sign.
  {
    id: 'boathouse',
    width: 5,
    wall: 'planks',
    roof: { form: 'gable', color: 'blue', height: 42 },
    door: { at: 2, style: 'barn', paint: 'teal', lantern: 'left' },
    sign: { icon: 'anchor', at: 4 },
  },
];

/** More for the street: trades, an inn, a chapel, two more houses. */
const street: BuildingSpec[] = [
  // The inn: two timbered storeys, dormers in a red roof, lanterns at the door.
  {
    id: 'inn',
    width: 7,
    storeys: 2,
    wall: 'timber',
    roof: { form: 'gable', color: 'red', height: 40 },
    door: { at: 3.5, style: 'panelled', paint: 'green', lantern: 'both', step: true },
    windows: [{ at: 1.25, lit: 'curtains' }, { at: 5.75 }],
    upperWindows: [{ at: 1.25 }, { at: 5.75, lit: 'dark' }],
    sign: { icon: 'mug', at: 3.5 },
    dormers: [2, 5],
    chimney: 3.5,
  },
  // The smithy: brick under slate, a wide door for the forge, a hammer on the sign.
  {
    id: 'smithy',
    width: 6,
    wall: 'brick',
    roof: { form: 'gable', color: 'slate', height: 42 },
    door: { at: 2, style: 'barn', paint: 'wood', lantern: 'left' },
    windows: [{ at: 5 }],
    sign: { icon: 'hammer', at: 3.75 },
    chimney: 5,
  },
  // The chapel: white plaster, a slate roof, tall windows, a steeple with a bell.
  {
    id: 'chapel',
    width: 5,
    wall: 'plaster',
    roof: { form: 'gable', color: 'slate', height: 44 },
    door: { at: 2.5, style: 'panelled', paint: 'red', step: true },
    windows: [{ at: 1, kind: 'tall' }, { at: 4, kind: 'tall' }],
    turret: 'steeple',
  },
  // The flower shop: a pink awning, a bloom on the sign, two dormers in a green roof.
  {
    id: 'flower-shop',
    width: 6,
    wall: 'plaster',
    roof: { form: 'hip', color: 'green', height: 40 },
    door: { at: 4.5, style: 'shop', paint: 'rose' },
    windows: [{ at: 2.5, kind: 'shop' }],
    awning: 'rose',
    sign: { icon: 'flower', at: 0.8 },
    dormers: [1.25, 4.75],
  },
  // The surgery: a teal door up a step, a heart on the sign, an attic dormer.
  {
    id: 'surgery',
    width: 5,
    wall: 'plaster',
    roof: { form: 'gable', color: 'teal', height: 44 },
    door: { at: 3.5, style: 'panelled', paint: 'teal', step: true },
    windows: [{ at: 2.1, kind: 'tall' }],
    sign: { icon: 'heart', at: 0.9 },
    dormers: [2.5],
  },
  // A slim yellow house with a rose door and rose shutters, three tiles wide and two storeys tall.
  {
    id: 'house-rose',
    width: 3,
    storeys: 2,
    wall: 'yellow',
    roof: { form: 'hip', color: 'slate', height: 34 },
    door: { at: 1.5, style: 'panelled', paint: 'rose', lantern: 'left' },
    upperWindows: [{ at: 1.5, shutters: 'rose' }],
  },
  // A townhouse under a plum roof, with an attic dormer.
  {
    id: 'townhouse-plum',
    width: 5,
    storeys: 2,
    wall: 'plaster',
    roof: { form: 'hip', color: 'plum', height: 40 },
    door: { at: 3.5, style: 'panelled', paint: 'blue' },
    windows: [{ at: 1.5, box: true }],
    upperWindows: [{ at: 1.25, shutters: 'plum' }, { at: 3.75, shutters: 'plum', lit: 'curtains' }],
    dormers: [2.5],
    chimney: true,
  },
  // The cobbler: a shop one room wide, a boot on the sign upstairs.
  {
    id: 'cobbler',
    width: 3,
    storeys: 2,
    wall: 'plaster',
    roof: { form: 'gable', color: 'red', height: 34 },
    door: { at: 1.5, style: 'shop', paint: 'wood' },
    upperWindows: [{ at: 2.1, lit: 'curtains' }],
    awning: 'green',
    sign: { icon: 'boot', at: 0.8 },
    chimney: true,
  },
];

/** The winter village: the same kit under snow. */
const winter: BuildingSpec[] = [
  // A timbered cottage under snow.
  {
    id: 'cottage-snow',
    width: 4,
    wall: 'timber',
    roof: { form: 'gable', color: 'red', height: 42, snow: true },
    door: { at: 1.5, style: 'panelled', paint: 'green' },
    windows: [{ at: 3 }],
    chimney: 2.5,
  },
  // A long log cabin under snow.
  {
    id: 'cabin-snow',
    width: 5,
    wall: 'log',
    roof: { form: 'gable', color: 'slate', height: 40, snow: true },
    door: { at: 1.5, style: 'plain', paint: 'red' },
    windows: [{ at: 3.6, shutters: 'green' }],
    chimney: 3,
  },
  // The winter bakery: the door on the right, the oven's chimney capped with snow.
  {
    id: 'bakery-snow',
    width: 5,
    storeys: 2,
    wall: 'yellow',
    roof: { form: 'hip', color: 'orange', height: 38, snow: true },
    door: { at: 3.5, style: 'shop', paint: 'wood' },
    windows: [{ at: 1.5, kind: 'shop' }],
    upperWindows: [{ at: 1, lit: 'curtains' }, { at: 2.25 }],
    awning: 'red',
    sign: { icon: 'loaf', at: 3.5 },
    chimney: 4,
  },
  // A brick townhouse under a snowed blue roof.
  {
    id: 'townhouse-snow',
    width: 4,
    storeys: 2,
    wall: 'brick',
    roof: { form: 'hip', color: 'blue', height: 38, snow: true },
    door: { at: 2.5, style: 'panelled', paint: 'red', lantern: 'right' },
    upperWindows: [{ at: 1, shutters: 'red' }, { at: 3, shutters: 'red', lit: 'curtains' }],
    chimney: true,
  },
  // The cafe in winter: the built-in cafe with snow on its roof.
  {
    id: 'cafe-snow',
    width: 6,
    wall: 'plaster',
    roof: { form: 'hip', color: 'orange', height: 40, snow: true },
    door: { at: 2.5, style: 'shop', paint: 'teal' },
    windows: [{ at: 4.25, kind: 'shop' }],
    awning: 'teal',
    sign: { icon: 'cup', at: 1 },
    chimney: 5,
  },
  // The smithy in winter: the forge keeps the snow thin along the eave.
  {
    id: 'smithy-snow',
    width: 6,
    wall: 'brick',
    roof: { form: 'gable', color: 'slate', height: 42, snow: true },
    door: { at: 2, style: 'barn', paint: 'wood', lantern: 'left' },
    windows: [{ at: 5 }],
    sign: { icon: 'hammer', at: 3.75 },
    chimney: 5,
  },
  // A snowed-in plank shed, for firewood.
  {
    id: 'shed-snow',
    width: 3,
    wall: 'planks',
    roof: { form: 'gable', color: 'red', height: 32, snow: true },
    door: { at: 1.5, style: 'plain', paint: 'wood' },
  },
  // The chapel in winter: stone walls, snow on the roof and the spire.
  {
    id: 'chapel-snow',
    width: 5,
    wall: 'stone',
    roof: { form: 'gable', color: 'slate', height: 44, snow: true },
    door: { at: 2.5, style: 'panelled', paint: 'blue', step: true },
    windows: [{ at: 1, kind: 'tall' }, { at: 4, kind: 'tall', lit: 'curtains' }],
    turret: 'steeple',
  },
];

/** Every added preset, in the order of the contact sheet. */
export const morePresetSpecs: BuildingSpec[] = [...farm, ...harbour, ...street, ...winter];
