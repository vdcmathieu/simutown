/**
 * Render a contact sheet of the built-in art to a PNG, so art can be reviewed by eye.
 *
 *   pnpm sheet <group|all> [--scale 6] [--only text]
 *
 * Output goes to out/sheets/<group>.png, and the cell order is printed to stdout.
 * Props with an emissive layer are shown twice: by day, and lit on a dark backdrop.
 */
import { art, buildings, interiorProps, interiorTerrain, natureProps, packs, streetProps } from '../src/art';
import type { Sprite } from '../src/core/sprite';
import type { Dir } from '../src/core/types';
import { type Cell, propCells, spriteCell, terrainCells, writeSheet } from './sheet-kit';

function characterCells(): Cell[] {
  const cells: Cell[] = [];
  const dirs: Dir[] = ['down', 'left', 'right', 'up'];
  for (const def of Object.values(art.characters)) {
    let first = true;
    const push = (pose: string, set: Record<Dir, Sprite[]>) => {
      for (const dir of dirs) {
        set[dir].forEach((s, i) => {
          cells.push(spriteCell(`${def.id}.${pose}.${dir}#${i}`, s, 'moss.2', undefined, first));
          first = false;
        });
      }
    };
    push('idle', def.idle);
    push('walk', def.walk);
    for (const [pose, set] of Object.entries(def.poses ?? {})) push(pose, set);
  }
  return cells;
}

function uiCells(): Cell[] {
  const cells: Cell[] = [];
  for (const [name, s] of Object.entries(art.emotes)) cells.push(spriteCell(`emote.${name}`, s, 'moss.2'));
  let first = true;
  for (const [ch, g] of Object.entries(art.font.glyphs)) {
    cells.push(spriteCell(`glyph ${JSON.stringify(ch)}`, g.sprite, 'cream.2', undefined, first));
    first = false;
  }
  return cells;
}

/** An expansion pack: its grounds, then its props on the lawn. */
const packGroup = (name: string) => () => [...terrainCells(Object.values(packs[name]!.terrain)), ...propCells(packs[name]!.props)];

const GROUPS: Record<string, () => Cell[]> = {
  terrain: terrainCells,
  nature: () => propCells(natureProps),
  street: () => propCells(streetProps),
  buildings: () => propCells(buildings),
  characters: characterCells,
  ui: uiCells,
  // rooms: the grounds (the ink on its own, then each floor and wall) and the furniture, on a floor
  interior: () => [...terrainCells(Object.values(interiorTerrain)), ...propCells(interiorProps, 'cream.1')],
  ...Object.fromEntries(Object.keys(packs).map((name) => [name, packGroup(name)])),
};

function main() {
  const args = process.argv.slice(2);
  const flag = (name: string) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args.splice(i, 2)[1] : undefined;
  };
  const scaleArg = flag('scale');
  const only = flag('only');
  const group = args[0] ?? 'all';
  const names = group === 'all' ? Object.keys(GROUPS) : [group];
  for (const name of names) {
    const make = GROUPS[name];
    if (!make) throw new Error(`unknown group "${name}". Try: ${Object.keys(GROUPS).join(', ')}, all`);
    let cells = make();
    if (only) cells = cells.filter((c) => c.label.includes(only));
    writeSheet(name, cells, `out/sheets/${name}.png`, scaleArg ? Number(scaleArg) : undefined);
  }
}

main();
