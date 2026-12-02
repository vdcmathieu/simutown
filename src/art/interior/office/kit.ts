// Small helpers shared by the office furniture: materials, a wall-piece maker, a run piece
// whose outline stays open where it joins its neighbour, and a ramp-for-ramp recolour.
import type { Slot } from '../../../core/palette';
import { recolor, sprite, type Sprite } from '../../../core/sprite';
import type { PropDef } from '../../../core/types';
import { type Mat, outlined } from '../draw';

/** Pale painted metal: `steel.4`, `steel.3`, `steel.2`. Cabinets, racks, machine bodies. */
export const METAL: Mat = ['4', '3', '2'];
/** A white laminate desk top and its edge: `cream.2`, `cream.2`, `cream.1`. */
export const LAMINATE: Mat = ['c', 'c', 'b'];

/** A side of a sprite's box where a run piece joins the next one. */
export type OpenSide = 'top' | 'left' | 'right';

function rows(art: string): string[] {
  return art
    .split('\n')
    .map((r) => r.trim())
    .filter((r) => r !== '');
}

/**
 * A standing piece of a run: closed in ink like `outlined`, except on the `open` sides,
 * where its colours run to the edge of the box so the next piece joins without a seam.
 */
export function outlinedOpen(art: string, open: OpenSide[]): Sprite {
  let grid = rows(art);
  // repeat the edge row or column outwards, so the ink never closes an open side
  const [l, r, t] = [open.includes('left'), open.includes('right'), open.includes('top')];
  grid = grid.map((row) => (l ? row[0]! : '') + row + (r ? row[row.length - 1]! : ''));
  if (t) grid = [grid[0]!, ...grid];
  const h = grid.length;
  const w = grid[0]!.length;
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? '.' : grid[y]![x]!);
  const inked = grid.map((row, y) =>
    [...row]
      .map((ch, x) => {
        if (ch !== '.') return ch;
        const near = [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)];
        return near.some((c) => c !== '.' && c !== '0') ? '0' : '.';
      })
      .join(''),
  );
  const cut = inked.slice(t ? 1 : 0).map((row) => row.slice(l ? 1 : 0, r ? row.length - 1 : row.length));
  return sprite(cut.join('\n'), { anchor: [0, cut.length] });
}

/** A prop on the back wall: 32 pixels tall at most, no footprint, no cast shadow. */
export function onWall(id: string, art: string, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite: outlined(art), castHeight: 0, ...extra };
}

/** A colour as the tones a recolour needs: light, base, shade. Two-tone ramps repeat the base. */
export type Tones = readonly [light: Slot, base: Slot, shade: Slot];
/** The accent colours of the office: chairs, partitions, plant pots. */
export const TONES: Record<string, Tones> = {
  teal: ['teal.1', 'teal.1', 'teal.0'],
  red: ['brick.2', 'brick.1', 'brick.0'],
  plum: ['plum.1', 'plum.1', 'plum.0'],
  blue: ['sky.2', 'sky.1', 'sky.0'],
  yellow: ['ochre.3', 'ochre.2', 'ochre.1'],
  rose: ['rose.1', 'rose.1', 'rose.0'],
};

/**
 * `base` under a new id, with the teal it is drawn in swapped for another colour (frames
 * and the emissive layer included). Everything in the office with a colour variant is
 * drawn in teal first.
 */
export function inColour(base: PropDef, id: string, [, tone, shade]: Tones): PropDef {
  const map = { 'teal.1': tone, 'teal.0': shade } as Partial<Record<Slot, Slot>>;
  const out: PropDef = { ...base, id, sprite: recolor(base.sprite, map) };
  if (base.anim) out.anim = { ...base.anim, frames: base.anim.frames.map((f, i) => (i === 0 ? out.sprite : recolor(f, map))) };
  return out;
}
