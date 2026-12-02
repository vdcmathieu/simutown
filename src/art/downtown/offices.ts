/**
 * The offices of the downtown pack, each a spec for `makeOffice`: two towers, a concrete
 * block, a small studio, a brick office, a bank and a low canteen. Every one has its own
 * silhouette, wall and accent colour.
 */
import type { PropDef } from '../../core/types';
import { makeOffice } from './kit';
import { acUnitsArt, antennaArt, antennaGlowArt, skylightArt, stairHutArt, tankArt, ventArt } from './rooftop-art';

/** The landmark: a tower of glass ribbons and pale blue panels, 5 tiles wide and 10 tall, with a red crown and an antenna. */
export const tower: PropDef = makeOffice({
  id: 'tower',
  width: 5,
  wall: 'sky',
  accent: ['brick.1', 'brick.0'],
  door: { tile: 2, kind: 'glass' },
  lobby: 'glass',
  canopy: 'slab',
  tiers: [
    { floors: 6, glass: 10, panes: 9 },
    { floors: 0, inset: 16, panes: 1, band: true, roof: 6, things: [{ art: antennaArt, at: 36, glow: antennaGlowArt }] },
  ],
  seed: 3,
});

/** The second tower: teal sheet metal and glass, stepped back twice, under a water tank. */
export const towerStepped: PropDef = makeOffice({
  id: 'tower-stepped',
  width: 4,
  wall: 'teal',
  accent: ['ochre.2', 'ochre.1'],
  door: { tile: 1, kind: 'double' },
  lobby: 'glass',
  canopy: 'slab',
  tiers: [
    { floors: 2, bays: 2, pier: 4, panes: 3, lit: [[0, 0], [0, 2], [0, 5], [1, 3]] },
    { floors: 2, inset: 8, bays: 2, pier: 4, panes: 2, lit: [[0, 2], [1, 0]] },
    { floors: 0, inset: 16, panes: 1, band: true, roof: 7, things: [{ art: tankArt, at: 25 }] },
  ],
  seed: 8,
});

/** A concrete office block: four floors of ribbon windows, a plum band and canopy. */
export const officeBlock: PropDef = makeOffice({
  id: 'office-block',
  width: 6,
  wall: 'concrete',
  accent: ['plum.1', 'plum.0'],
  door: { tile: 2, kind: 'double' },
  lobby: 'glass',
  canopy: 'slab',
  tiers: [{ floors: 4, floorH: 16, bays: 4, pier: 4, panes: 2, band: true, things: [{ art: stairHutArt, at: 10 }, { art: acUnitsArt, at: 66 }] }],
  seed: 5,
});

/** A studio: pale yellow plaster, one tall studio window upstairs, a rose door and a sign. */
export const studio: PropDef = makeOffice({
  id: 'studio',
  width: 4,
  wall: 'yellow',
  accent: ['rose.1', 'rose.0'],
  door: { tile: 1, kind: 'rose' },
  lobby: 'windows',
  blank: [0],
  sign: { shape: 'triangle', at: 3 },
  tiers: [{ floors: 1, floorH: 18, glass: 10, edge: 4, panes: 4, band: true, things: [{ art: skylightArt, at: 30 }] }],
  depth: 2,
  seed: 2,
});

/** A brick office of three floors with a teal door. */
export const brickOffice: PropDef = makeOffice({
  id: 'brick-office',
  width: 4,
  wall: 'brick',
  accent: ['teal.1', 'teal.0'],
  door: { tile: 2, kind: 'teal' },
  lobby: 'windows',
  tiers: [{ floors: 2, floorH: 16, bays: 3, pier: 4, panes: 2, lit: [[0, 0], [0, 4], [1, 2]], things: [{ art: ventArt, at: 6 }] }],
  seed: 4,
});

/** A bank: a wide glass lobby and a double door under a colonnade of tall windows, with a green band. */
export const bank: PropDef = makeOffice({
  id: 'bank',
  width: 6,
  wall: 'plaster',
  accent: ['moss.1', 'moss.0'],
  door: { tile: 2, kind: 'double' },
  lobby: 'glass',
  canopy: 'slab',
  sign: { shape: 'diamond', at: 74 },
  tiers: [{ floors: 1, floorH: 18, glass: 10, bays: 5, edge: 4, pier: 4, panes: 1, band: true, roof: 10, things: [{ art: skylightArt, at: 40 }] }],
  depth: 2,
  seed: 6,
});

/** A canteen: a low glass pavilion under an orange awning, with a clerestory band of glass above it. */
export const canteen: PropDef = makeOffice({
  id: 'canteen',
  width: 5,
  wall: 'concrete',
  accent: ['ochre.1', 'ochre.0'],
  door: { tile: 2, kind: 'glass' },
  lobby: 'glass',
  canopy: 'orange',
  tiers: [{ floors: 1, floorH: 14, glass: 8, panes: 6, band: true, roof: 9, things: [{ art: ventArt, at: 60 }] }],
  depth: 2,
  seed: 7,
});
