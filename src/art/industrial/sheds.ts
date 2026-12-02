/**
 * `makeShed`: paint a works building from a spec and return a complete PropDef. A shed is a
 * tall ground floor under a flat roof (or a sawtooth), with a roller door, a person's door,
 * a band of glass and one or two things on the roof. See "Offices and works" in docs/STYLE.md.
 */
import type { Slot } from '../../core/palette';
import type { PropDef } from '../../core/types';
import { door, type Paint } from '../buildings/doors';
import { PAINT, type PaintName, type Tones, Works } from './kit';
import { ROOF_PIECES } from './roof-art';
import { chimneyStack, sawtooth } from './stack';

/** What `makeShed` builds from. Positions are whole tiles from the left edge unless they say pixels. */
export interface ShedSpec {
  id: string;
  /** Width in tiles. */
  width: number;
  /** Height of the wall in pixels, plinth included: 32 for an office floor, 40 to 48 for a hall. */
  wallH: number;
  wall: PaintName;
  /** A 2-pixel band of strong colour under the parapet: the building's accent. */
  accent?: Slot;
  /** A roller door `w` tiles wide and `h` pixels tall, standing `open` pixels open. */
  roller?: { at: number; w: number; h?: number; paint: PaintName; open?: number };
  /** The person's door, on a whole tile. */
  door?: { at: number; paint: Paint };
  /** Bands of glass at door height: left edge and width in pixels, and which panes are lit at dusk. */
  windows?: { x: number; w: number; pane?: number; lit?: number[] }[];
  /** Office floors above the ground floor, 16 pixels each inside `wallH`: a band of glass with these panes lit. */
  upper?: { lit: number[] }[];
  /** What stands on the roof, by its left edge in pixels. */
  roof?: { piece: keyof typeof ROOF_PIECES; x: number }[];
  /** Teeth of a sawtooth roof in place of the flat one, and which of them are lit at dusk. */
  sawtooth?: { teeth: number; lit?: number[] };
  /** A chimney stack this many pixels tall at the right end. */
  chimney?: number;
  /** Footprint depth in tiles. */
  depth: 2 | 3;
}

const ROOF = 8; // the roof's top, seen from above
const PARAPET = 3;
const TOOTH = 18;
const PLINTH = 4;

/** The wall's face: upright seams on sheet metal, a few joints on concrete, a few bricks on brick. */
function face(k: Works, wall: PaintName, t: Tones, y: number, h: number): void {
  const x0 = 1;
  const w = k.W - 2;
  k.rect(t.base, x0, y, w, h);
  if (wall === 'brick') {
    for (let i = 0; i < w * h / 180; i++) k.rect(t.shade, x0 + 3 + ((i * 37) % (w - 10)), y + 5 + ((i * 3) % Math.max(1, (h - 12) >> 2)) * 4, 4, 2);
  } else if (wall === 'concrete' || wall === 'plaster') {
    for (let x = x0 + 31; x < x0 + w - 8; x += 32) k.rect(t.shade, x, y + 2, 1, h - 2);
  } else {
    for (let x = x0 + 5; x < x0 + w - 2; x += 6) k.rect(t.shade, x, y + 2, 1, h - 2);
  }
  // the parapet's shadow, a lit left edge and a shaded right one
  k.rect(t.shade, x0, y, w, 2);
  k.rect(t.light, x0, y + 2, 1, h - 2);
  k.rect(t.shade, x0 + w - 2, y, 2, h);
}

/** Paint a shed from its spec. */
export function makeShed(spec: ShedSpec): PropDef {
  const t: Tones = PAINT[spec.wall];
  const topH = spec.sawtooth ? TOOTH : ROOF + 1;
  const bodyH = topH + PARAPET + spec.wallH + 1;
  const rise = Math.max(spec.chimney ? spec.chimney - bodyH + 2 : 0, spec.roof?.length ? 6 : 0) + 1;
  const k = new Works(spec.width, rise + bodyH);
  const { W, H } = k;
  const wallY = rise + topH + PARAPET;
  const base = H - 1; // the ink base line
  const roofTone = spec.wall === 'teal' ? 'steel.4' : t.light;

  // --- roof ---
  if (spec.sawtooth) sawtooth(k, 1, rise, W - (spec.chimney ? 17 : 2), TOOTH, spec.sawtooth.teeth, spec.sawtooth.lit ?? []);
  else {
    k.rect(roofTone, 1, rise, W - 2, ROOF);
    k.rect(spec.wall === 'teal' ? 'steel.3' : t.shade, 1, rise + ROOF, W - 2, 1);
    for (const r of spec.roof ?? []) k.put(ROOF_PIECES[r.piece], r.x, rise + 5 - ROOF_PIECES[r.piece].h);
  }
  // --- parapet and wall ---
  k.rect(t.light === t.base ? roofTone : t.light, 1, wallY - PARAPET, W - 2, 1);
  k.rect(t.base, 1, wallY - PARAPET + 1, W - 2, PARAPET - 1);
  face(k, spec.wall, t, wallY, spec.wallH - PLINTH);
  if (spec.accent) k.rect(spec.accent, 1, wallY + 2, W - 2, 2);
  (spec.upper ?? []).forEach((floor, i) => {
    const y = wallY + (spec.accent ? 6 : 4) + i * 16;
    k.rect(t.shade, 4, y - 1, W - 8, 11);
    k.glass(5, y, W - 10, 9, t.shade, 8, floor.lit);
    if (floor.lit.length) k.light(W / 2, y + 4, 22, { ground: false });
  });
  k.rect('steel.3', 1, base - PLINTH, W - 2, PLINTH - 1);
  k.rect('steel.2', 1, base - 1, W - 2, 1);

  // --- openings ---
  const places: Record<string, { dx: number; dy: number }> = {};
  if (spec.roller) {
    const r = spec.roller;
    const p = PAINT[r.paint];
    const [x, w, h] = [r.at * 16 + 1, r.w * 16 - 2, r.h ?? 30];
    const y = base - h;
    k.ink(x - 1, y - 5, w + 2, h + 5);
    k.rect('steel.3', x, y - 4, w, 3); // the roller's box
    k.rect('steel.4', x, y - 4, w, 1);
    k.rect(p.base, x, y, w, h);
    for (let sy = y + 2; sy < y + h; sy += 3) k.rect(p.shade, x, sy, w, 1);
    k.rect(p.light, x, y, 1, h);
    const open = r.open ?? 0;
    if (open) {
      // inside: a dark hall with a lit floor and a crate's silhouette
      const oy = base - open;
      k.ink(x, oy - 1, w, 1);
      k.rect('steel.1', x, oy, w, open);
      k.rect('steel.2', x, base - 4, w, 4);
      k.rect('steel.2', x + w - 13, oy + 3, 9, open - 7);
      k.glow('ochre.1', x, oy, w, open);
      k.glow('ochre.2', x, base - 4, w, 4);
      k.glow('wood.0', x + w - 13, oy + 3, 9, open - 7);
      k.light(x + w / 2, base - 6, 40, { flicker: 0.05 });
    }
    places.dock = { dx: r.at + (r.w >> 1), dy: 1 };
  }
  const top = base - 24; // doors and windows share a top line
  for (const win of spec.windows ?? []) {
    k.rect(t.shade, win.x - 1, top + 1, win.w + 1, 13);
    k.glass(win.x, top + 2, win.w - 1, 10, t.shade, win.pane ?? 8, win.lit ?? []);
    k.rect(t.light === t.base ? 'steel.4' : t.light, win.x - 1, top + 13, win.w + 1, 1);
    if (win.lit?.length) k.light(win.x + win.w / 2, top + 7, 26);
  }
  if (spec.door) {
    k.put(door('plain', spec.door.paint), spec.door.at * 16, top);
    places.door = { dx: spec.door.at, dy: 1 };
  }
  if (spec.chimney) chimneyStack(k, W - 15, base, spec.chimney);

  return k.finish(spec.id, { footprint: { w: spec.width, h: spec.depth }, places, castHeight: spec.wallH + 6 });
}
