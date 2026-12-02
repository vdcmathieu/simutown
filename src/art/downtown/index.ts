/**
 * The downtown pack: the business district on a bright weekday morning. Glass towers and
 * smaller offices, a paved plaza, a street with a few cars and a bus stop.
 *
 * The offices are painted by `makeOffice` (kit.ts) from the specs in offices.ts. Everything
 * else is a text grid in the `*-art.ts` files beside this one, anchored here at its
 * bottom-left corner, [0, h].
 *
 * Two new grounds (the priorities of the built-in ones are in `src/art/terrain/index.ts`):
 *
 *   1.75  asphalt    the road, two or three tiles wide. It draws a thin edge on cobble and
 *                    dirt. It may touch: pavement (which draws the kerb), the grass kinds
 *                    (their turf edge), cobble, and dirt end-on. Not the built-in road, soil,
 *                    water, basin or sand.
 *   2.5   pavement   pale slabs, for a plaza and the footway along a road. It stands a step
 *                    above the ground around it and draws a kerb on asphalt, cobble and
 *                    dirt. It may touch: asphalt, cobble, the grass kinds, soil (a bed's
 *                    border) and basin (the stone rim). Not the built-in road (a hard seam
 *                    with a kerb on it), water or sand.
 *
 * Road markings are flat props for asphalt tiles: `lane-line` (one dash per tile, astride
 * the tile's lower edge), `zebra-crossing` (two tiles wide, one per lane) and `parking-bay`
 * (two tiles, open to the south).
 */
import type { Slot } from '../../core/palette';
import { recolor, sprite, type Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { asphaltLooks, kerb, laneLineArt, parkingBayArt, pavementLooks, roadEdge, zebraArt } from './ground';
import { bank, brickOffice, canteen, officeBlock, studio, tower, towerStepped } from './offices';
import { billboardArt, coffeeCartArt, flagpolesArt0, flagpolesArt1, flagpolesArt2, planterHedgeArt, planterTreeArt, plazaBenchArt, sculptureArt, waterWallArt0, waterWallArt1, waterWallArt2 } from './plaza-art';
import { bollardRowArt, busShelterArt, busShelterGlowArt, busStopArt, fireHydrantArt, recyclingBinsArt, streetLightArt, streetLightGlowArt, TRAFFIC_LIGHT } from './street-art';
import { bikeRackArt, carArt, taxiSignArt, taxiSignGlowArt, vanArt } from './vehicles-art';

/** What the pack's props stand on, on the contact sheet. */
export const sheetBg: Slot = 'steel.4';

/** `base` with `patch` drawn over it, its top-left corner at (x0, y0). */
function inset(base: Sprite, x0: number, y0: number, patch: Sprite): Sprite {
  const px = new Uint8Array(base.px);
  for (let y = 0; y < patch.h; y++) {
    for (let x = 0; x < patch.w; x++) {
      const p = patch.px[y * patch.w + x]!;
      if (p !== 0) px[(y0 + y) * base.w + x0 + x] = p;
    }
  }
  return { ...base, px };
}

/** An empty sprite the size of `like`, with `patch` at (x0, y0): a glow layer. */
function glowOf(like: Sprite, x0: number, y0: number, patch: Sprite): Sprite {
  return inset({ ...like, px: new Uint8Array(like.px.length) }, x0, y0, patch);
}

/** A single-tile solid prop. */
function small(id: string, s: Sprite, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite: s, footprint: { w: 1, h: 1 }, ...extra };
}

type Paint = Partial<Record<Slot, Slot>>;
// The red car, repainted: its shade, side and lit top. Two-tone ramps put the dark tone on the side.
const GREEN: Paint = { 'brick.0': 'moss.0', 'brick.1': 'moss.1', 'brick.2': 'moss.2' };
const PLUM: Paint = { 'brick.0': 'plum.0', 'brick.1': 'plum.0', 'brick.2': 'plum.1' };
const TEAL: Paint = { 'brick.0': 'teal.0', 'brick.1': 'teal.0', 'brick.2': 'teal.1' };
const YELLOW: Paint = { 'brick.0': 'ochre.1', 'brick.1': 'ochre.2', 'brick.2': 'ochre.3' };

/** A parked car, two tiles long. People walk round it. */
function car(id: string, paint?: Paint): PropDef {
  return { id, sprite: paint ? recolor(carArt, paint) : carArt, footprint: { w: 2, h: 1 }, castHeight: 12 };
}

// The taxi: the car in yellow, with a chequered band along the doors and a sign on the roof.
const chequer = sprite(`
  1155115511551155115511551155
  5511551155115511551155115511
`);
const taxi = inset(inset(recolor(carArt, YELLOW), 2, 14, chequer), 12, 0, taxiSignArt);

// The traffic light, one lamp lit per frame; the other two are dark.
type Lamp = 'red' | 'amber' | 'green';
function trafficLight(lit: Lamp): Sprite {
  const on = (lamp: Lamp, base: Slot, light: Slot, off: Slot): [Slot, Slot] => (lit === lamp ? [base, light] : [off, off]);
  const [R, S] = on('red', 'brick.1', 'brick.2', 'brick.0');
  const [A, B] = on('amber', 'ochre.2', 'ochre.3', 'ochre.0');
  const [G, H] = on('green', 'moss.2', 'moss.3', 'moss.0');
  return sprite(TRAFFIC_LIGHT, { legend: { R, S, A, B, G, H }, anchor: [0, 40] });
}
const lights = { green: trafficLight('green'), amber: trafficLight('amber'), red: trafficLight('red') };

/**
 * The props of the downtown pack.
 *
 * Offices (each with a `door` place, and `door-right` under a double door): `tower`,
 * `tower-stepped`, `office-block`, `studio`, `brick-office`, `bank`, `canteen`.
 * On the road: `car-red`, `car-green`, `car-plum`, `car-teal`, `taxi`, `delivery-van`, and
 * the flat markings `lane-line`, `zebra-crossing` and `parking-bay`.
 * Along it: `bus-shelter` (three seats), `bus-stop`, `traffic-light`, `street-light`,
 * `recycling-bins`, `fire-hydrant`, `bollard-row`, `bike-rack`.
 * On the plaza: `planter-tree`, `planter-hedge`, `plaza-bench` (two seats),
 * `plaza-sculpture`, `water-wall` (animated), `coffee-cart` (places `front` and `vendor`,
 * like the market stall), `flagpoles` (animated) and `billboard`.
 */
export const downtownProps: Record<string, PropDef> = {
  tower,
  'tower-stepped': towerStepped,
  'office-block': officeBlock,
  studio,
  'brick-office': brickOffice,
  bank,
  canteen,
  'car-red': car('car-red'),
  'car-green': car('car-green', GREEN),
  'car-plum': car('car-plum', PLUM),
  'car-teal': car('car-teal', TEAL),
  // The roof sign is lit after dusk; its light stays on the car.
  taxi: {
    id: 'taxi',
    sprite: taxi,
    emissive: glowOf(taxi, 12, 0, taxiSignGlowArt),
    lights: [{ dx: 16, dy: -20, radius: 10, slot: 'ochre.2', ground: false }],
    footprint: { w: 2, h: 1 },
    castHeight: 12,
  },
  'delivery-van': { id: 'delivery-van', sprite: vanArt, footprint: { w: 2, h: 1 }, castHeight: 16, places: { back: { dx: -1, dy: 0 } } },
  // The sitters' feet land 2 pixels in front of the base line, so they are drawn over the seat.
  'bus-shelter': {
    id: 'bus-shelter',
    sprite: busShelterArt,
    emissive: busShelterGlowArt,
    lights: [{ dx: 24, dy: -24, radius: 34, slot: 'ochre.2' }],
    footprint: { w: 3, h: 1 },
    places: { left: { dx: 0, dy: 1 }, middle: { dx: 1, dy: 1 }, right: { dx: 2, dy: 1 } },
    seats: { left: { x: 13, y: 2 }, middle: { x: 24, y: 2 }, right: { x: 35, y: 2 } },
    castHeight: 20,
  },
  'bus-stop': small('bus-stop', busStopArt, { places: { front: { dx: 0, dy: 1 } } }),
  // A slow cycle: four seconds of green, amber, then eight of red. The glow is one soft
  // halo round the head, since an emissive layer cannot follow the frames.
  'traffic-light': small('traffic-light', lights.green, {
    anim: { frames: [lights.green, lights.amber, lights.red, lights.red], fps: 0.25 },
    lights: [{ dx: 8, dy: -29, radius: 12, slot: 'ochre.2', ground: false }],
  }),
  'street-light': small('street-light', streetLightArt, {
    emissive: streetLightGlowArt,
    lights: [{ dx: 3, dy: -35, radius: 40, slot: 'ochre.2' }, { dx: 12, dy: -35, radius: 40, slot: 'ochre.2' }],
  }),
  'recycling-bins': small('recycling-bins', recyclingBinsArt),
  'fire-hydrant': small('fire-hydrant', fireHydrantArt),
  'bollard-row': small('bollard-row', bollardRowArt, { castHeight: 10 }),
  'bike-rack': { id: 'bike-rack', sprite: bikeRackArt, footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } }, castHeight: 10 },
  'planter-tree': small('planter-tree', planterTreeArt, { castHeight: 20 }),
  'planter-hedge': { id: 'planter-hedge', sprite: planterHedgeArt, footprint: { w: 2, h: 1 }, castHeight: 14 },
  // Like the built-in bench: feet 2 pixels in front of the base line.
  'plaza-bench': {
    id: 'plaza-bench',
    sprite: plazaBenchArt,
    footprint: { w: 2, h: 1 },
    places: { left: { dx: 0, dy: 1 }, right: { dx: 1, dy: 1 } },
    seats: { left: { x: 8, y: 2 }, right: { x: 24, y: 2 } },
  },
  'plaza-sculpture': { id: 'plaza-sculpture', sprite: sculptureArt, footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } }, castHeight: 24 },
  'water-wall': {
    id: 'water-wall',
    sprite: waterWallArt0,
    anim: { frames: [waterWallArt0, waterWallArt1, waterWallArt2], fps: 3 },
    footprint: { w: 3, h: 1 },
    places: { front: { dx: 1, dy: 1 }, west: { dx: -1, dy: 0 }, east: { dx: 3, dy: 0 } },
    castHeight: 14,
  },
  'coffee-cart': { id: 'coffee-cart', sprite: coffeeCartArt, footprint: { w: 3, h: 1 }, places: { front: { dx: 1, dy: 1 }, vendor: { dx: 1, dy: -1 } } },
  flagpoles: {
    id: 'flagpoles',
    sprite: flagpolesArt0,
    anim: { frames: [flagpolesArt0, flagpolesArt1, flagpolesArt2], fps: 2 },
    footprint: { w: 3, h: 1 },
    castHeight: 30,
  },
  billboard: { id: 'billboard', sprite: billboardArt, footprint: { w: 3, h: 1 }, castHeight: 24 },
  'lane-line': { id: 'lane-line', sprite: laneLineArt, flat: true },
  'zebra-crossing': { id: 'zebra-crossing', sprite: zebraArt, flat: true },
  'parking-bay': { id: 'parking-bay', sprite: parkingBayArt, flat: true },
};

/** The grounds of the downtown pack: `asphalt` and `pavement`. Their priorities and neighbours are at the top of this file. */
export const downtownTerrain: Record<string, TerrainDef> = {
  asphalt: { id: 'asphalt', variants: asphaltLooks, priority: 1.75, fringe: roadEdge },
  pavement: { id: 'pavement', variants: pavementLooks, priority: 2.5, fringe: kerb },
};
