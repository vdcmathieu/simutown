/**
 * `makeOffice`: paint an office building from a spec and return a complete PropDef.
 *
 * An office is a ground floor at the scale of the town (32 pixels, a door a person fits, a
 * lobby) under one or more tiers of compressed floors, each tier closed by a parapet and
 * the top of its flat roof. A tier may be narrower than the one below: that is a setback.
 * The rules are in "Offices and works" of docs/STYLE.md.
 */
import type { Slot } from '../../core/palette';
import { slotIndex } from '../../core/palette';
import type { Sprite } from '../../core/sprite';
import { TILE, type LightDef, type PropDef } from '../../core/types';
import { done, INK, Layers, rect } from '../buildings/canvas';
import { door, type Paint } from '../buildings/doors';
import { type AwningColor, awning, AWNING_H, awningWidth } from '../buildings/extras';
import { brickMarks, glassBand, glassDoor, glassDoubleDoor, hash, type Pane, type WallKind, wallFace, WALLS } from './kit-parts';
import { SIGNS } from './rooftop-art';

/** A run of floors of one width, with the roof that closes it. */
export interface Tier {
  floors: number;
  /** Pixels per floor, 14 to 18. Default 14. */
  floorH?: number;
  /** Rows of glass per floor, 8 to 10. Default 9. */
  glass?: number;
  /** Pixels this tier stands in from each side of the building. Default 0. */
  inset?: number;
  /** Glass bays across the tier, with a pier of wall between two. Default 1. */
  bays?: number;
  /** Panes in each bay. */
  panes: number;
  /** Width of a pier between bays, and of the wall at each end. Defaults 3 and 3. */
  pier?: number;
  edge?: number;
  /** A band of the accent colour under the parapet. */
  band?: boolean;
  /** Rows of roof top that show, 6 to 10. Default 8. */
  roof?: number;
  /**
   * The panes lit at dusk, as [floor, pane] with floor 0 at the top and pane 0 on the left.
   * Without it the seed picks about a third of them.
   */
  lit?: [number, number][];
  /** What stands on this tier's roof: a sprite, its left edge from the building's left edge, its glow. */
  things?: { art: Sprite; at: number; glow?: Sprite }[];
}

/** What `makeOffice` builds from. */
export interface OfficeSpec {
  id: string;
  /** Width in tiles, 3 to 6. */
  width: number;
  wall: WallKind;
  /** The building's one strong colour: its base and its shade. */
  accent: readonly [Slot, Slot];
  /** The door: its left tile, and a glass door, a glass double door or a painted panelled one. */
  door: { tile: number; kind: 'glass' | 'double' | Paint };
  /** Ground-floor glazing: `glass` from the fascia to the plinth, `windows` with a sill, or `none`. */
  lobby: 'glass' | 'windows' | 'none';
  /** Tiles that get no lobby glazing (the door's never do). */
  blank?: number[];
  /** Over the door: a flat canopy in the accent colour, or a striped awning across the front. */
  canopy?: 'slab' | AwningColor;
  /** A shape sign on the fascia, its left edge in pixels. */
  sign?: { shape: keyof typeof SIGNS; at: number };
  tiers: Tier[];
  /** Footprint depth in tiles. Default 3. */
  depth?: 2 | 3;
  /** Picks the glints and the lit windows. */
  seed?: number;
}

const GROUND = 32;
/** Rows of a lower roof that stay in view in front of a set-back tier. */
const FRONT = 4;
const HEAD = 3;
const PARAPET = 3;

/** Build an office from a spec. See `OfficeSpec`; positions are checked and a bad spec throws. */
export function makeOffice(spec: OfficeSpec): PropDef {
  const fail = (m: string): never => {
    throw new Error(`makeOffice("${spec.id}"): ${m}`);
  };
  const W = spec.width * TILE;
  const wall = WALLS[spec.wall] ?? fail(`unknown wall "${spec.wall}". Valid: ${Object.keys(WALLS).join(', ')}.`);
  const seed = spec.seed ?? 1;
  const doorW = spec.door.kind === 'double' ? 32 : 16;
  if (spec.door.tile < 1 || spec.door.tile + doorW / TILE > spec.width - 1) fail('the door needs a tile clear of each corner.');

  // First pass: heights, measured up from the base line (row 0 is the ink base line).
  let top = 1 + GROUND; // rows used so far
  let below = 0; // rows of roof on the tier below
  let tallest = top;
  const laid = spec.tiers.map((t, k) => {
    const floorH = t.floorH ?? 14;
    const roof = t.roof ?? 8;
    // a set-back tier stands on the roof below, on an ink line, FRONT rows back from its parapet
    const base = k === 0 ? top : top - below + FRONT + 1;
    const roofTop = base + HEAD + t.floors * floorH + PARAPET + roof; // one past the last roof row
    for (const th of t.things ?? []) tallest = Math.max(tallest, roofTop - roof + th.art.h + 1);
    top = roofTop;
    below = roof;
    tallest = Math.max(tallest, roofTop + 1);
    return { t, floorH, roof, base, roofTop };
  });
  const H = tallest;
  const y = (up: number): number => H - 1 - up; // rows up from the base line -> canvas row
  const l = new Layers(W, H);
  const c = l.day;
  const lit: Pane[] = [];
  const lights: LightDef[] = [];

  // --- the ground floor and the first tier share one face ---
  const gt = y(GROUND); // top row of the ground floor
  rect(c, INK, 0, gt, W, GROUND + 1);
  wallFace(c, wall, 1, gt, W - 2, GROUND - 4);
  rect(c, wall.shade, W - 3, gt, 2, GROUND - 4);
  rect(c, wall.shade, 1, gt, W - 2, 1);
  rect(c, 'steel.4', 1, gt + 28, W - 2, 1);
  rect(c, 'steel.3', 1, gt + 29, W - 2, 3);
  rect(c, 'steel.2', 1, gt + 31, W - 2, 1);

  // --- tiers, bottom to top ---
  laid.forEach(({ t, floorH, roof, base, roofTop }, k) => {
    const inset = t.inset ?? 0;
    const xa = 1 + inset;
    const w = W - 2 - 2 * inset;
    const edge = t.edge ?? 3;
    const pier = t.pier ?? 3;
    const bays = t.bays ?? 1;
    const glass = t.glass ?? 9;
    const ftop = y(base + HEAD + t.floors * floorH - 1); // first row of the facade
    const rtop = y(roofTop - 1); // first row of the roof
    rect(c, INK, xa - 1, rtop - 1, w + 2, y(base) - rtop + 2 + (k === 0 ? 0 : 1));
    // the roof top: the wall's light tone, shaded at the back and along the parapet
    rect(c, wall.base, xa, rtop, w, roof);
    rect(c, wall.shade, xa, rtop, w, 1);
    rect(c, wall.shade, xa + w - 2, rtop, 2, roof);
    rect(c, wall.shade, xa, rtop + roof - 1, w, 1);
    // the parapet: a lit lip, the face, its shadow
    rect(c, wall.lip, xa, rtop + roof, w, 1);
    rect(c, wall.base, xa, rtop + roof + 1, w, 1);
    rect(c, wall.deep, xa, rtop + roof + 2, w, 1);
    // the facade
    const fh = HEAD + t.floors * floorH;
    wallFace(c, wall, xa, ftop, w, fh);
    if (t.band) {
      rect(c, spec.accent[0], xa, ftop, w, HEAD - 1);
      rect(c, spec.accent[1], xa, ftop + HEAD - 1, w, 1);
    }
    const gw = w - 2 * edge - (bays - 1) * pier;
    if (gw % bays !== 0) fail(`tier ${k}: ${gw} pixels of glass do not divide into ${bays} bays; change "edge" or "pier".`);
    const rows: Pane[][] = [];
    for (let f = 0; f < t.floors; f++) {
      const gy = ftop + HEAD + f * floorH;
      const row: Pane[] = [];
      for (let b = 0; b < bays; b++) row.push(...glassBand(c, wall, xa + edge + b * (gw / bays + pier), gy, gw / bays, glass, t.panes, seed + f * 7 + b));
      if (wall.joints === 'none') rect(c, wall.lip, xa + edge, gy + glass, w - 2 * edge, 1);
      rows.push(row);
    }
    rect(c, wall.shade, xa + w - 2, ftop + (t.band ? HEAD : 0), 2, fh - (t.band ? HEAD : 0));
    // the lit windows: the spec's own picks, or about a third of them, with no run of three
    // along a floor or up a column
    const on: boolean[][] = [];
    for (const [f, i] of t.lit ?? []) lit.push(rows[f]?.[i] ?? fail(`tier ${k}: no pane ${i} on floor ${f}.`));
    (t.lit ? [] : rows).forEach((row, f) => {
      on.push(row.map((_, i) => hash(i, f, seed * 31 + k) < 0.36 && !(on[f - 1]?.[i] && on[f - 2]?.[i])));
      on[f]!.forEach((v, i) => {
        if (v && on[f]![i - 1] && on[f]![i - 2]) on[f]![i] = false;
        else if (v) lit.push(row[i]!);
      });
    });
    for (const th of t.things ?? []) {
      const ty = rtop + roof - 2 - th.art.h + 1;
      l.put(th.glow ? { day: th.art, lit: th.glow } : th.art, th.at, ty);
      if (th.glow) lights.push({ dx: th.at + th.art.w / 2, dy: ty + 2 - H, radius: 12, slot: 'brick.1', ground: false });
    }
  });

  // --- the ground floor's openings ---
  const dx = spec.door.tile * TILE;
  const doorTiles = doorW === 32 ? [spec.door.tile, spec.door.tile + 1] : [spec.door.tile];
  const skip = new Set([...doorTiles, ...(spec.blank ?? [])]);
  if (spec.lobby !== 'none') {
    const gh = spec.lobby === 'glass' ? 20 : 14;
    for (let t0 = 0; t0 < spec.width; t0++) {
      if (skip.has(t0)) continue;
      let t1 = t0;
      while (t1 + 1 < spec.width && !skip.has(t1 + 1)) t1++;
      // a run of free tiles is one window, a pane to a tile, clear of the corners and the door
      const x0 = t0 * TILE + (t0 === 0 ? 4 : 2);
      const x1 = (t1 + 1) * TILE - (t1 === spec.width - 1 ? 4 : 2);
      const panes = glassBand(c, wall, x0, gt + 8, x1 - x0, gh, t1 - t0 + 1, seed + t0);
      rect(c, wall.deep, x0 - 1, gt + 7, x1 - x0 + 2, 1);
      rect(c, spec.lobby === 'glass' ? wall.deep : wall.lip, x0 - 1, gt + 8 + gh, x1 - x0 + 2, 1);
      lit.push(...panes);
      lights.push({ dx: (x0 + x1) / 2, dy: gt + 18 - H, radius: 30, slot: 'ochre.2' });
      t0 = t1;
    }
  }
  const leaf = spec.door.kind === 'glass' ? glassDoor : spec.door.kind === 'double' ? glassDoubleDoor : door('panelled', spec.door.kind);
  l.put(leaf, dx, gt + 8);
  if (leaf.lit) lights.push({ dx: dx + doorW / 2, dy: gt + 20 - H, radius: 20, slot: 'ochre.2' });
  if (spec.canopy === 'slab') {
    rect(c, INK, dx - 4, gt + 1, doorW + 8, 6);
    rect(c, spec.accent[0], dx - 3, gt + 2, doorW + 6, 3);
    rect(c, spec.accent[1], dx - 3, gt + 5, doorW + 6, 1);
  } else if (spec.canopy) {
    const aw = awningWidth(W - 16);
    l.put(awning(spec.canopy, aw), Math.floor((W - aw) / 2), gt + 7 - AWNING_H);
  }
  if (spec.sign) l.put(SIGNS[spec.sign.shape], spec.sign.at, gt - 2);
  // bricks last, so that none is cut by a window: on the facade of the first tier and the ground floor
  if (wall.joints === 'bricks') {
    const first = laid[0];
    const ftop = first ? y(first.base + HEAD + first.t.floors * first.floorH - 1) : gt;
    brickMarks(c, wall, 1, ftop, W - 2, gt + 28 - ftop, seed);
  }

  // --- the glow: lit panes turn to lamplight, wherever nothing was pasted over the glass ---
  const warm = new Map([[slotIndex('sky.0'), slotIndex('ochre.2')], [slotIndex('sky.1'), slotIndex('ochre.2')], [slotIndex('sky.2'), slotIndex('ochre.3')]]);
  for (const p of lit) {
    for (let py = p.y; py < p.y + p.h; py++) {
      for (let px = p.x; px < p.x + p.w; px++) {
        const v = warm.get(c.px[py * W + px]!);
        if (v !== undefined) l.glow.px[py * W + px] = v;
      }
    }
  }

  const places: Record<string, { dx: number; dy: number }> = { door: { dx: spec.door.tile, dy: 1 } };
  if (doorW === 32) places['door-right'] = { dx: spec.door.tile + 1, dy: 1 };
  return {
    id: spec.id,
    sprite: done(l.day, [0, H]),
    emissive: done(l.glow, [0, H]),
    footprint: { w: spec.width, h: spec.depth ?? 3 },
    lights,
    places,
    // A tower's real shadow would cross the whole plaza: cast from the first floors only.
    castHeight: Math.min(48, GROUND + (spec.tiers[0]?.floors ?? 0) * 14),
  };
}
