/**
 * The harbor pack: a small fishing harbour and its beach on a bright day. Boats, a pier's
 * posts, the catch and the gear on the quay, a lighthouse, and a beach with umbrellas.
 *
 * Every sprite is drawn as a text grid in the `*-art.ts` files beside this one and anchored
 * here at its bottom-left corner, [0, h]. Boats and buoys go on water tiles, which are solid
 * already, so they have no footprint of their own.
 *
 * Two new grounds (the priorities of the built-in ones are in `src/art/terrain/index.ts`):
 *
 *   6    sea        open water, as solid as the pond. It draws a stone quay wall on the
 *                   grounds below it, and may touch: cobble, road and the grass kinds (the
 *                   wall), sand and wet-sand (a beach), plank (a pier, which starts one tile
 *                   inland). Not water or basin (the same priority: a hard seam), and not
 *                   dirt or soil.
 *   6.5  wet-sand   the strip of beach the waves reach. It runs into the sea in tongues
 *                   closed by a line of foam, and dry sand drifts over it. It may touch:
 *                   sea, sand, plank. Keep a tile of dry sand between it and anything else.
 */
import type { Slot } from '../../core/palette';
import { recolor, sprite, type Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { stallArt } from '../street/props-art';
import { beachTowelArt, beachUmbrellaArt, deckChairArt, sandcastleArt, seashellsArt, starfishArt } from './beach-art';
import { fishingBoatArt, fishingBoatGlowArt, rowboatArt, rowboatBeachedArt, sailboatArt } from './boats-art';
import { quayWall, seaLooks, seaSwell, surf, wetSandLooks } from './ground';
import { fishTrayArt, harborFlagArt, lighthouseArt, lighthouseDoorArt, lighthouseGlowArt } from './landmark-art';
import { anchorArt, bollardArt, buoyArt, fishCrateArt, gullPostArt, gullPostTurnArt, lifeRingArt, netRackArt, pierPostArt } from './quay-art';

/** The rows of a text grid, trimmed, without the blank lines around it. */
function rowsOf(art: string): string[] {
  return art.split('\n').map((r) => r.trim()).filter((r) => r !== '');
}

/** A text grid as a sprite anchored at its bottom-left corner. */
function standing(art: string): Sprite {
  return sprite(art, { anchor: [0, rowsOf(art).length] });
}

/** The same grid one pixel higher: its spare top row goes to the bottom. For things that bob. */
function lifted(art: string): string {
  const rows = rowsOf(art);
  return [...rows.slice(1), rows[0]!].join('\n');
}

/** The same grid one pixel lower: its spare bottom row goes to the top. */
function sunk(art: string): string {
  const rows = rowsOf(art);
  return [rows[rows.length - 1]!, ...rows.slice(0, -1)].join('\n');
}

/** `base` with the rows from `y0` down replaced by the rows of `patch`, which is as wide. */
function withRows(base: Sprite, y0: number, patch: Sprite): Sprite {
  const px = new Uint8Array(base.px);
  px.set(patch.px, y0 * base.w);
  return { ...base, px };
}

/** `base` with `patch` drawn over it, its top-left corner at (x0, y0). Clear pixels of the patch leave the base as it is. */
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

/** A single-tile solid prop. */
function small(id: string, s: Sprite, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite: s, footprint: { w: 1, h: 1 }, ...extra };
}

type Paint = Partial<Record<Slot, Slot>>;
// The brick ramp of a red drawing, repainted ramp for ramp.
const BLUE: Paint = { 'brick.0': 'sky.0', 'brick.1': 'sky.1', 'brick.2': 'sky.2' };
const YELLOW: Paint = { 'brick.0': 'ochre.1', 'brick.1': 'ochre.2', 'brick.2': 'ochre.3' };
const TEAL: Paint = { 'brick.0': 'teal.0', 'brick.1': 'teal.1', 'brick.2': 'teal.1' };

const rowboat = standing(rowboatArt);
const sailboat = standing(sailboatArt);
const sailboatUp = standing(lifted(sailboatArt));
const RED_SAIL: Paint = { 'steel.5': 'brick.1', 'steel.4': 'brick.0' };
const buoy = standing(buoyArt);
const buoyDown = standing(sunk(buoyArt));
const gull = standing(gullPostArt);
const gullTurned = standing(gullPostTurnArt);
const flag = harborFlagArt.map(standing);
const umbrella = standing(beachUmbrellaArt);

// The fish stall is the market stall with a blue awning and a tray of fish on its counter.
// The lighthouse with its door set in the middle tile, standing on the stone foot (6 rows).
const lighthouse = standing(lighthouseArt);
const lighthouseDoor = sprite(lighthouseDoorArt);
const lighthouseWithDoor = inset(lighthouse, 16, lighthouse.h - 6 - lighthouseDoor.h, lighthouseDoor);

const fishStall = withRows(recolor(stallArt, { 'brick.1': 'sky.1', 'brick.0': 'sky.0' }), 33, sprite(fishTrayArt));

/** A beach umbrella: no footprint, so people walk and sit under it. Its pole is the middle of its two tiles. */
function umbrellaProp(id: string, paint?: Paint): PropDef {
  return { id, sprite: paint ? recolor(umbrella, paint) : umbrella, castHeight: 30 };
}

/** A sailing boat that rides up and down a pixel. */
function sailboatProp(id: string, paint?: Paint): PropDef {
  const frames = [sailboat, sailboatUp].map((s) => (paint ? recolor(s, paint) : s));
  return { id, sprite: frames[0]!, anim: { frames, fps: 1 }, castHeight: 8 };
}

/** A buoy that dips a pixel. */
function buoyProp(id: string, paint?: Paint): PropDef {
  const frames = [buoy, buoyDown].map((s) => (paint ? recolor(s, paint) : s));
  return { id, sprite: frames[0]!, anim: { frames, fps: 1.5 }, castHeight: 6 };
}

/**
 * The props of the harbor pack.
 *
 * Afloat (place them on `sea` or `water` tiles): `rowboat` (two seats, `stern` and `bow`;
 * moor it beside a pier so a sitter has a tile to walk from), `sailboat` and `sailboat-red`,
 * `fishing-boat`, `buoy` and `buoy-yellow`, and the posts `pier-post` and `gull-post`.
 * On the quay: `bollard`, `fish-crate`, `ship-anchor`, `net-rack`, `life-ring`, `harbor-flag`,
 * `fish-stall` (places `front` and `vendor`, like the market stall) and the `lighthouse`,
 * which lights its lantern at dusk. On the beach: `beach-umbrella` in four colours,
 * `deck-chair` (two tiles wide, a seat), `beach-towel`, `sandcastle`, `seashells`, `starfish` and
 * `rowboat-beached`.
 */
export const harborProps: Record<string, PropDef> = {
  // The sitters' feet are on the thwarts, 9 pixels behind the base line, so the boat is drawn
  // over their legs and they show from the chest up.
  rowboat: {
    id: 'rowboat',
    sprite: rowboat,
    anim: { frames: [rowboat, standing(lifted(rowboatArt))], fps: 1 },
    seats: { stern: { x: 10, y: -9, dir: 'down' }, bow: { x: 21, y: -9, dir: 'down' } },
    castHeight: 4,
  },
  'rowboat-beached': { id: 'rowboat-beached', sprite: standing(rowboatBeachedArt), footprint: { w: 2, h: 1 }, castHeight: 8 },
  sailboat: sailboatProp('sailboat'),
  'sailboat-red': sailboatProp('sailboat-red', RED_SAIL),
  // The wheelhouse window is lit after dusk; its light stays on the boat.
  'fishing-boat': {
    id: 'fishing-boat',
    sprite: standing(fishingBoatArt),
    emissive: standing(fishingBoatGlowArt),
    lights: [{ dx: 15, dy: -21, radius: 16, slot: 'ochre.2', ground: false }],
    castHeight: 10,
  },
  buoy: buoyProp('buoy'),
  'buoy-yellow': buoyProp('buoy-yellow', YELLOW),
  'pier-post': small('pier-post', standing(pierPostArt)),
  'gull-post': small('gull-post', gull, { anim: { frames: [gull, gull, gull, gullTurned], fps: 1 } }),
  bollard: small('bollard', standing(bollardArt)),
  'fish-crate': small('fish-crate', standing(fishCrateArt)),
  'ship-anchor': small('ship-anchor', standing(anchorArt)),
  'net-rack': { id: 'net-rack', sprite: standing(netRackArt), footprint: { w: 2, h: 1 } },
  'life-ring': small('life-ring', standing(lifeRingArt), { places: { front: { dx: 0, dy: 1 } } }),
  'harbor-flag': small('harbor-flag', flag[0]!, { anim: { frames: [flag[0]!, flag[1]!, flag[0]!, flag[2]!], fps: 2 } }),
  'fish-stall': {
    id: 'fish-stall',
    sprite: fishStall,
    footprint: { w: 3, h: 1 },
    places: { front: { dx: 1, dy: 1 }, vendor: { dx: 1, dy: -1 } },
  },
  // The landmark, 7 tiles tall. The lantern is 95 pixels up, so its wide light reaches the ground weakly:
  // a broad, soft pool over the mole and the water at its foot.
  lighthouse: {
    id: 'lighthouse',
    sprite: lighthouseWithDoor,
    emissive: standing(lighthouseGlowArt),
    footprint: { w: 3, h: 2 },
    lights: [{ dx: 24, dy: -95, radius: 96, slot: 'ochre.2' }],
    places: { front: { dx: 1, dy: 1 } },
  },
  'beach-umbrella': umbrellaProp('beach-umbrella'),
  'beach-umbrella-blue': umbrellaProp('beach-umbrella-blue', BLUE),
  'beach-umbrella-yellow': umbrellaProp('beach-umbrella-yellow', YELLOW),
  'beach-umbrella-teal': umbrellaProp('beach-umbrella-teal', TEAL),
  // Two tiles wide, with the chair in the middle of them. The sitter's feet land a pixel in
  // front of the base line, so they are drawn over the sling and the frame shows round them.
  'deck-chair': {
    id: 'deck-chair',
    sprite: standing(deckChairArt),
    footprint: { w: 2, h: 1 },
    places: { front: { dx: 0, dy: 1 } },
    seats: { seat: { x: 16, y: 1, dir: 'down' } },
    castHeight: 10,
  },
  'beach-towel': { id: 'beach-towel', sprite: standing(beachTowelArt), flat: true },
  sandcastle: small('sandcastle', standing(sandcastleArt), { castHeight: 8 }),
  seashells: { id: 'seashells', sprite: standing(seashellsArt), flat: true },
  starfish: { id: 'starfish', sprite: standing(starfishArt), flat: true },
};

/** The grounds of the harbor pack: `sea` and `wet-sand`. Their priorities and neighbours are at the top of this file. */
export const harborTerrain: Record<string, TerrainDef> = {
  sea: { id: 'sea', variants: seaLooks, anims: seaSwell, solid: true, priority: 6, fringe: quayWall },
  'wet-sand': { id: 'wet-sand', variants: wetSandLooks, priority: 6.5, fringe: surf },
};
