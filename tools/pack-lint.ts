/**
 * The rules of docs/STYLE.md that a machine can check, for one prop or one ground. Used by
 * `tools/pack.ts` while a pack is drawn and by `test/packs.test.ts` once it is built in.
 */
import { type Slot, SLOTS, slotIndex } from '../src/core/palette';
import type { Sprite } from '../src/core/sprite';
import { type PropDef, type TerrainDef, TILE } from '../src/core/types';

/** A side of a sprite's box where its outline may be open, to join the next piece. */
export type Side = 'top' | 'left' | 'right';

const INK = slotIndex('steel.0');

/** Coloured pixels that touch an empty pixel or a closed side of the box, as "x,y". */
function leaks(s: Sprite, open: Side[]): string[] {
  const at = (x: number, y: number): number | undefined => (x < 0 || y < 0 || x >= s.w || y >= s.h ? undefined : s.px[y * s.w + x]);
  const out: string[] = [];
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      const v = at(x, y)!;
      if (v === 0 || v === INK) continue;
      const around: [number | undefined, Side | 'bottom'][] = [
        [at(x, y - 1), 'top'],
        [at(x - 1, y), 'left'],
        [at(x + 1, y), 'right'],
        [at(x, y + 1), 'bottom'],
      ];
      const bad = around.some(([n, side]) => n === 0 || (n === undefined && !(side !== 'bottom' && open.includes(side))));
      if (bad) out.push(`${x},${y}`);
    }
  }
  return out;
}

/** How many coloured pixels of a sprite use each slot. */
function census(s: Sprite): Map<Slot, number> {
  const count = new Map<Slot, number>();
  for (const v of s.px) if (v !== 0) count.set(SLOTS[v - 1]!, (count.get(SLOTS[v - 1]!) ?? 0) + 1);
  return count;
}

/** The machine-checkable rules of docs/STYLE.md, for one prop. Returns the complaints. */
export function lintProp(def: PropDef, key: string, open: Side[]): string[] {
  const out: string[] = [];
  const s = def.sprite;
  if (def.id !== key) out.push(`id "${def.id}" is registered under "${key}"`);
  // The anchor is the bottom-left corner. A tree is anchored under its trunk instead, half a
  // tile or a tile in, so its canopy overhangs; a building's step may reach 4 px below its base line.
  if (s.ax < 0 || s.ax >= s.w || s.ax % (TILE / 2) !== 0 || s.ay > s.h || s.h - s.ay > 4) {
    out.push(`anchor is [${s.ax}, ${s.ay}], expected the bottom-left corner [0, ${s.h}]`);
  }
  if (s.w % TILE !== 0) out.push(`width ${s.w} is not a whole number of tiles`);
  const frames = [s, ...(def.anim?.frames ?? [])];
  for (const f of [def.emissive, ...(def.anim?.frames ?? [])]) {
    if (f && (f.w !== s.w || f.h !== s.h || f.ax !== s.ax || f.ay !== s.ay)) out.push('an anim or emissive frame differs from the sprite in size or anchor');
  }
  if (def.anim && def.anim.frames[0] !== s) out.push('`sprite` should be the first frame of `anim`');
  const fp = def.footprint ?? { w: 0, h: 0 };
  if (fp.w * TILE > s.w) out.push(`footprint ${fp.w} tiles is wider than the sprite`);
  for (const [name, p] of Object.entries(def.places ?? {})) {
    if (p.dx >= 0 && p.dx < fp.w && p.dy <= 0 && p.dy > -fp.h) out.push(`place "${name}" is on the prop's own footprint`);
  }
  frames.forEach((f, i) => {
    const tag = frames.length > 1 ? ` (frame ${i})` : '';
    const count = census(f);
    const coloured = [...count.values()].reduce((a, b) => a + b, 0);
    if (def.flat) {
      if (count.has('steel.0')) out.push(`flat prop uses ink${tag}: its darkest line is the dark end of its own ramp`);
      return;
    }
    const open_ = leaks(f, open);
    if (open_.length) out.push(`outline is open at ${open_.length} pixel(s)${tag}: ${open_.slice(0, 6).join(' ')}${open_.length > 6 ? ' ...' : ''}`);
    for (const ground of ['moss.2', 'cream.1'] as const) {
      const share = (count.get(ground) ?? 0) / Math.max(1, coloured - (count.get('steel.0') ?? 0));
      if (share > 0.4) out.push(`${Math.round(share * 100)}% of it is ${ground}, a ground colour${tag}`);
    }
    // a piece of a run (a fence post seen end-on) may be little more than its outline
    if (!open.length && (count.get('steel.0') ?? 0) / Math.max(1, coloured) > 0.5 && coloured > 60) out.push(`more than half of it is ink${tag}`);
  });
  return out;
}

/** The same for a ground. */
export function lintTerrain(def: TerrainDef, key: string): string[] {
  const out: string[] = [];
  if (def.id !== key) out.push(`id "${def.id}" is registered under "${key}"`);
  const anims = [...(def.anim?.frames ?? []), ...(def.anims ?? []).flatMap((a) => a.frames)];
  const looks = [...def.variants, ...anims, ...Object.values(def.fringe ?? {}).flat()];
  if (looks.some((s) => s.w !== TILE || s.h !== TILE || s.ax !== 0 || s.ay !== 0)) out.push('every tile and fringe piece must be 16x16 with anchor [0, 0]');
  if (!def.outside && looks.some((s) => s.px.includes(INK))) out.push('terrain uses ink: its darkest line is the dark end of its own ramp');
  if (!anims.length && def.variants.length < 3) out.push(`${def.variants.length} variant(s): a ground that covers many tiles needs at least three`);
  return out;
}
