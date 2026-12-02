/**
 * The cells of a contact sheet and their layout, shared by `tools/sheet.ts` (the built-in
 * art by group) and `tools/pack.ts` (one expansion pack, with its lint and its boards).
 */
import { art } from '../src/art';
import { compileTheme, daylight, lutRgb, type Slot } from '../src/core/palette';
import type { Sprite } from '../src/core/sprite';
import { Surface } from '../src/core/surface';
import type { PropDef, TerrainDef } from '../src/core/types';
import { writePNG } from '../src/node/png';

export const lut = compileTheme(daylight);
export const col = (slot: Slot, a = 255) => [...lutRgb(lut, slot), a] as const;

export interface Cell {
  label: string;
  w: number;
  h: number;
  draw(out: Surface, x: number, y: number): void;
  /** Start a new row before this cell. */
  br?: boolean;
}

const PAD = 3;

export function spriteCell(label: string, s: Sprite, bg: Slot, overlay?: Sprite, br?: boolean): Cell {
  return {
    label,
    w: s.w + PAD * 2,
    h: s.h + PAD * 2,
    br,
    draw(out, x, y) {
      out.rect(x, y, s.w + PAD * 2, s.h + PAD * 2, col(bg));
      out.blit(s, x + PAD + s.ax, y + PAD + s.ay, lut);
      if (overlay) out.blit(overlay, x + PAD + s.ax, y + PAD + s.ay, lut);
    },
  };
}

export function terrainCells(defs: TerrainDef[] = Object.values(art.terrain)): Cell[] {
  const cells: Cell[] = [];
  // a fringe shared by several grounds (the cap of a room) is drawn once
  const shown = new Set<object>();
  for (const def of defs) {
    const looks = def.anims?.length ? def.anims.flatMap((a) => a.frames) : def.anim ? def.anim.frames : def.variants;
    looks.forEach((s, i) => {
      cells.push({
        label: `${def.id}${def.anim ? '~' : '#'}${i} (3x3)`,
        w: s.w * 3,
        h: s.h * 3,
        br: i === 0,
        draw(out, x, y) {
          for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) out.blit(s, x + k * s.w, y + j * s.h, lut);
        },
      });
    });
    // all variants mixed, the way a real field looks
    if (!def.anim && def.variants.length > 1) {
      cells.push({
        label: `${def.id} mixed (5x3)`,
        w: 16 * 5,
        h: 16 * 3,
        draw(out, x, y) {
          for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 5; k++) {
              const v = def.variants[(k * 7 + j * 13 + k * j) % def.variants.length]!;
              out.blit(v, x + k * 16, y + j * 16, lut);
            }
          }
        },
      });
    }
    if (def.fringe && shown.has(def.fringe)) continue;
    if (def.fringe) shown.add(def.fringe);
    for (const [side, entry] of Object.entries(def.fringe ?? {})) {
      [entry].flat().forEach((s, i) => cells.push(spriteCell(`${def.id}.fringe.${side}#${i}`, s, 'steel.3')));
    }
  }
  return cells;
}

export function propCells(props: Record<string, PropDef>, bg: Slot = 'moss.2'): Cell[] {
  const cells: Cell[] = [];
  for (const def of Object.values(props)) {
    const frames = def.anim ? def.anim.frames : [def.sprite];
    frames.forEach((s, i) => cells.push(spriteCell(`${def.id}${def.anim ? `~${i}` : ''}`, s, bg)));
    if (def.emissive) cells.push(spriteCell(`${def.id} (lit)`, frames[0]!, 'steel.1', def.emissive));
  }
  return cells;
}

function layout(cells: Cell[], maxW: number) {
  const GAP = 4;
  const placed: { cell: Cell; x: number; y: number }[] = [];
  const rows: string[][] = [];
  let x = GAP;
  let y = GAP;
  let rowH = 0;
  let width = 0;
  for (const cell of cells) {
    if ((cell.br && x > GAP) || (x > GAP && x + cell.w + GAP > maxW)) {
      x = GAP;
      y += rowH + GAP;
      rowH = 0;
    }
    if (x === GAP) rows.push([]);
    placed.push({ cell, x, y });
    rows[rows.length - 1]!.push(cell.label);
    x += cell.w + GAP;
    rowH = Math.max(rowH, cell.h);
    width = Math.max(width, x);
  }
  return { placed, rows, w: Math.max(width, GAP * 2), h: y + rowH + GAP };
}


/** Lay the cells out, write the PNG and print the order of the cells. Returns false when there is nothing to draw. */
export function writeSheet(name: string, cells: Cell[], path: string, scaleArg?: number): boolean {
  if (cells.length === 0) {
    console.log(`${name}: nothing to draw`);
    return false;
  }
  const { placed, rows, w, h } = layout(cells, 340);
  const sheet = new Surface(w, h).clear(col('steel.3'));
  for (const p of placed) p.cell.draw(sheet, p.x, p.y);
  const scale = scaleArg ?? Math.max(2, Math.min(6, Math.floor(2400 / Math.max(w, h))));
  writePNG(path, sheet.scaled(scale));
  console.log(`${name}: ${path} (${w * scale}x${h * scale}, scale ${scale})`);
  rows.forEach((r, i) => console.log(`  row ${i + 1}: ${r.join(' | ')}`));
  return true;
}
