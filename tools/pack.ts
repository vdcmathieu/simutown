/**
 * Review one expansion pack of art: a contact sheet of what it adds, a lint against the
 * rules of docs/STYLE.md a machine can check, and stills of its boards (the pack's art in
 * a small town or room, with people for scale).
 *
 *   pnpm tsx tools/pack.ts <pack> [--only text] [--scale 6] [--all] [--no-boards]
 *
 * A pack is a folder `src/art/<pack>/` whose index exports records of `PropDef` and
 * `TerrainDef`, plus optionally:
 *
 *   export const sheetBg: Slot                         // what its props stand on, on the sheet
 *   export const openSides: Record<string, Side[]>     // pieces that join a neighbour there
 *
 * The pack is registered in the built-in registry before anything is drawn, so the tool
 * works both before and after `src/art/index.ts` lists the pack. Only art that is new
 * since `tools/pack-baseline.json` is shown, unless `--all` is given.
 *
 * Boards are `tools/boards/<pack>.ts`, default-exporting `Board[]` (see below). Output:
 *
 *   out/packs/<pack>/sheet.png              the contact sheet (lit versions beside day ones)
 *   out/packs/<pack>/<board>-<hour>h.png    each board at each of its hours, at x3
 *   out/packs/<pack>/<board>-debug.png      solid tiles tinted, every place marked
 */
import { existsSync, readFileSync } from 'node:fs';
import { art } from '../src/art';
import { type Slot, SLOTS, slotIndex } from '../src/core/palette';
import type { Sprite } from '../src/core/sprite';
import { Surface } from '../src/core/surface';
import { type ActorState, type Dir, FRAME_H, FRAME_W, type PropDef, type TerrainDef, TILE, type Town } from '../src/core/types';
import { writePNG } from '../src/node/png';
import { createRenderer } from '../src/render';
import { type Cell, col, propCells, spriteCell, terrainCells, writeSheet } from './sheet-kit';

/** A side of a sprite's box where its outline may be open, to join the next piece. */
export type Side = 'top' | 'left' | 'right';

/** The pack's art in context: a town or a room, with people standing in it. */
export interface Board {
  /** A short kebab-case name, used in the file names. */
  name: string;
  /** A town from `defineTown`, or a room (`indoor: true`). */
  town: Town;
  /** People for scale and depth, by tile. Default pose 'idle', facing down. */
  actors?: { character: string; at: readonly [number, number]; dir?: Dir; pose?: string }[];
  /** Hours to render. Default [12, 20.5] outdoors, [12, 21] in a room. */
  hours?: number[];
  /** Default 1 outdoors (30 x 17 tiles in view), 2 in a room. */
  zoom?: number;
  /** The tile at the centre of the view. Default the middle of the map. */
  center?: readonly [number, number];
}

/** Where each pack's art lives. `bg` is what its standing props are shown on. */
const PACKS: Record<string, { module: string; bg: Slot }> = {
  autumn: { module: '../src/art/autumn/index.ts', bg: 'moss.2' },
  winter: { module: '../src/art/winter/index.ts', bg: 'steel.5' },
  garden: { module: '../src/art/garden/index.ts', bg: 'moss.2' },
  harbor: { module: '../src/art/harbor/index.ts', bg: 'cream.1' },
  farm: { module: '../src/art/farm/index.ts', bg: 'moss.2' },
  fair: { module: '../src/art/fair/index.ts', bg: 'moss.2' },
  camp: { module: '../src/art/camp/index.ts', bg: 'moss.2' },
  buildings: { module: '../src/art/buildings/index.ts', bg: 'moss.2' },
  interior: { module: '../src/art/interior/index.ts', bg: 'cream.1' },
};

const INK = slotIndex('steel.0');
const isProp = (v: unknown): v is PropDef => typeof v === 'object' && v !== null && 'sprite' in v && 'id' in v;
const isTerrain = (v: unknown): v is TerrainDef => typeof v === 'object' && v !== null && 'variants' in v && 'id' in v;

/** Every PropDef and TerrainDef in the records a pack's index exports. */
function collect(mod: Record<string, unknown>): { props: Record<string, PropDef>; terrain: Record<string, TerrainDef> } {
  const props: Record<string, PropDef> = {};
  const terrain: Record<string, TerrainDef> = {};
  for (const value of Object.values(mod)) {
    if (typeof value !== 'object' || value === null) continue;
    for (const [key, def] of Object.entries(value)) {
      if (isProp(def)) props[key] = def;
      else if (isTerrain(def)) terrain[key] = def;
    }
  }
  return { props, terrain };
}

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
function lintProp(def: PropDef, key: string, open: Side[]): string[] {
  const out: string[] = [];
  const s = def.sprite;
  if (def.id !== key) out.push(`id "${def.id}" is registered under "${key}"`);
  if (s.ax !== 0 || s.ay !== s.h) out.push(`anchor is [${s.ax}, ${s.ay}], expected the bottom-left corner [0, ${s.h}]`);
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
    if ((count.get('steel.0') ?? 0) / Math.max(1, coloured) > 0.5 && coloured > 60) out.push(`more than half of it is ink${tag}`);
  });
  return out;
}

/** The same for a ground. */
function lintTerrain(def: TerrainDef, key: string): string[] {
  const out: string[] = [];
  if (def.id !== key) out.push(`id "${def.id}" is registered under "${key}"`);
  const anims = [...(def.anim?.frames ?? []), ...(def.anims ?? []).flatMap((a) => a.frames)];
  const looks = [...def.variants, ...anims, ...Object.values(def.fringe ?? {}).flat()];
  if (looks.some((s) => s.w !== TILE || s.h !== TILE || s.ax !== 0 || s.ay !== 0)) out.push('every tile and fringe piece must be 16x16 with anchor [0, 0]');
  if (!def.outside && looks.some((s) => s.px.includes(INK))) out.push('terrain uses ink: its darkest line is the dark end of its own ramp');
  if (!anims.length && def.variants.length < 3) out.push(`${def.variants.length} variant(s): a ground that covers many tiles needs at least three`);
  return out;
}

/** Render a board at each of its hours, and once with its solid tiles and places marked. */
function renderBoard(pack: string, board: Board): void {
  const { town } = board;
  const zoom = board.zoom ?? (town.indoor ? 2 : 1);
  const [cx, cy] = board.center ?? [town.w / 2, town.h / 2];
  const camera = { x: Math.round(cx * TILE), y: Math.round(cy * TILE), zoom };
  const actors: ActorState[] = (board.actors ?? []).map((a, i) => {
    if (!art.characters[a.character]) throw new Error(`board "${board.name}": unknown character "${a.character}". Valid: ${Object.keys(art.characters).join(', ')}`);
    return { id: `${a.character}-${i}`, character: a.character, x: a.at[0] * TILE + 8, y: a.at[1] * TILE + 12, dir: a.dir ?? 'down', pose: a.pose ?? 'idle', animTime: 0 };
  });
  const frame = new Surface(FRAME_W, FRAME_H);
  const renderer = createRenderer(town);
  for (const hour of board.hours ?? (town.indoor ? [12, 21] : [12, 20.5])) {
    renderer.render({ t: 0, camera, timeOfDay: hour, actors, bubbles: [] }, frame);
    const path = `out/packs/${pack}/${board.name}-${hour}h.png`;
    writePNG(path, frame.scaled(3));
    console.log(`board ${board.name}: ${path}`);
  }
  createRenderer(town, { lighting: false }).render({ t: 0, camera, timeOfDay: 12, actors, bubbles: [] }, frame);
  const ox = Math.round(FRAME_W / 2 - camera.x * zoom);
  const oy = Math.round(FRAME_H / 2 - camera.y * zoom);
  const size = TILE * zoom;
  for (let ty = 0; ty < town.h; ty++) {
    for (let tx = 0; tx < town.w; tx++) {
      if (town.solid[ty * town.w + tx]) frame.rect(ox + tx * size, oy + ty * size, size, size, col('brick.2', 90));
    }
  }
  for (const p of Object.values(town.places)) frame.rect(ox + p.tx * size + size / 2 - 2, oy + p.ty * size + size / 2 - 2, 4, 4, col('teal.1'));
  writePNG(`out/packs/${pack}/${board.name}-debug.png`, frame.scaled(3));
  console.log(`board ${board.name}: out/packs/${pack}/${board.name}-debug.png, places: ${Object.keys(town.places).join(', ') || 'none'}`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const flag = (name: string) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args.splice(i, 2)[1] : undefined;
  };
  const has = (name: string) => {
    const i = args.indexOf(`--${name}`);
    if (i >= 0) args.splice(i, 1);
    return i >= 0;
  };
  const scale = flag('scale');
  const only = flag('only');
  const all = has('all');
  const noBoards = has('no-boards');
  const pack = args[0];
  const conf = pack ? PACKS[pack] : undefined;
  if (!pack || !conf) throw new Error(`usage: pnpm tsx tools/pack.ts <pack>. Packs: ${Object.keys(PACKS).join(', ')}`);

  const mod = (await import(conf.module)) as Record<string, unknown>;
  const found = collect(mod);
  const baseline = JSON.parse(readFileSync(new URL('./pack-baseline.json', import.meta.url), 'utf8')) as { props: string[]; terrain: string[] };
  const fresh = <T>(rec: Record<string, T>, old: string[]) => Object.entries(rec).filter(([k]) => all || !old.includes(k));
  const props = fresh(found.props, baseline.props);
  const terrain = fresh(found.terrain, baseline.terrain);
  // register, so boards and towns can name the pack's art before src/art/index.ts lists it
  Object.assign(art.props, found.props);
  Object.assign(art.terrain, found.terrain);

  const openSides = (mod.openSides ?? {}) as Record<string, Side[]>;
  const bg = (mod.sheetBg as Slot | undefined) ?? conf.bg;
  const ana = art.characters.ana!.idle.down[0]!;
  let cells: Cell[] = [
    spriteCell('ana (scale)', ana, bg),
    ...terrainCells(terrain.map(([, d]) => d)),
    ...propCells(Object.fromEntries(props.filter(([, d]) => !d.flat)), bg).map((c, i) => (i === 0 ? { ...c, br: true } : c)),
    ...propCells(Object.fromEntries(props.filter(([, d]) => d.flat)), bg).map((c, i) => (i === 0 ? { ...c, br: true } : c)),
  ];
  if (only) cells = cells.filter((c) => c.label.includes(only));
  console.log(`pack ${pack}: ${props.length} new prop(s), ${terrain.length} new ground(s)`);
  writeSheet(pack, cells, `out/packs/${pack}/sheet${only ? `-${only}` : ''}.png`, scale ? Number(scale) : undefined);

  let complaints = 0;
  for (const [key, def] of props) for (const c of lintProp(def, key, openSides[key] ?? [])) console.log(`LINT ${key}: ${c}`), complaints++;
  for (const [key, def] of terrain) for (const c of lintTerrain(def, key)) console.log(`LINT ${key}: ${c}`), complaints++;
  console.log(complaints ? `lint: ${complaints} complaint(s)` : 'lint: clean');

  const boardFile = new URL(`./boards/${pack}.ts`, import.meta.url);
  if (!noBoards && existsSync(boardFile)) {
    const boards = ((await import(boardFile.href)) as { default: Board[] }).default;
    for (const board of boards) renderBoard(pack, board);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
