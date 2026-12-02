/**
 * The expansion packs: every asset against the rules of docs/STYLE.md a machine can check,
 * and every pack's one-screen town. Whether a snowman looks like a snowman is checked by
 * eye: `pnpm tsx tools/pack.ts <pack>`.
 */
import { describe, expect, it } from 'vitest';
import { art, packs } from '../src/art';
import { openSides as fairOpen } from '../src/art/fair';
import { openSides as gardenOpen } from '../src/art/garden';
import { openSides as industrialOpen } from '../src/art/industrial';
import { openSides as winterOpen } from '../src/art/winter';
import { FRAME_H, FRAME_W, TILE, type Town } from '../src/core/types';
import { blossomCourt, fairGreen, frostHollow, gullHarbor, ironYard, mapleRow, orchardFarm, pineCamp, towerPlaza } from '../src/towns';
import { fmtTile, isWalkable, reachable } from '../src/world';
import { lintProp, lintTerrain, type Side } from '../tools/pack-lint';

/** Pieces that join a neighbour (a fence run, a string of bunting) leave their outline open on those sides. */
const OPEN: Record<string, Record<string, Side[]>> = { fair: fairOpen, garden: gardenOpen, industrial: industrialOpen, winter: winterOpen };

const TOWNS: Record<string, Town> = {
  autumn: mapleRow,
  winter: frostHollow,
  garden: blossomCourt,
  harbor: gullHarbor,
  farm: orchardFarm,
  fair: fairGreen,
  camp: pineCamp,
  downtown: towerPlaza,
  industrial: ironYard,
};

describe('expansion packs', () => {
  it('no two packs, and no pack and the built-in art, share an id', () => {
    const owner = new Map<string, string>();
    const clashes: string[] = [];
    for (const [name, pack] of Object.entries(packs)) {
      for (const id of [...Object.keys(pack.props), ...Object.keys(pack.terrain)]) {
        if (owner.has(id)) clashes.push(`${id}: ${owner.get(id)} and ${name}`);
        owner.set(id, name);
      }
    }
    expect(clashes).toEqual([]);
    // the registry holds every pack's art, so nothing was overwritten on the way in
    for (const [id, name] of owner) expect(art.props[id] ?? art.terrain[id], `${name}: ${id}`).toBeDefined();
  });

  for (const [name, pack] of Object.entries(packs)) {
    describe(name, () => {
      it('is a real pack: at least fourteen assets, one of them animated and one that glows', () => {
        const props = Object.values(pack.props);
        expect(props.length + Object.keys(pack.terrain).length).toBeGreaterThanOrEqual(14);
        expect(props.some((p) => p.anim)).toBe(true);
        expect(props.some((p) => p.emissive && p.lights?.length)).toBe(true);
      });

      it('passes the lint of the style rules', () => {
        const complaints = [
          ...Object.entries(pack.props).flatMap(([id, def]) => lintProp(def, id, OPEN[name]?.[id] ?? []).map((c) => `${id}: ${c}`)),
          ...Object.entries(pack.terrain).flatMap(([id, def]) => lintTerrain(def, id).map((c) => `${id}: ${c}`)),
        ];
        expect(complaints).toEqual([]);
      });

      it('has a town of one screen that uses the pack, with every place walkable and reachable', () => {
        const town = TOWNS[name]!;
        expect([town.w * TILE, town.h * TILE]).toEqual([FRAME_W, Math.ceil(FRAME_H / TILE) * TILE]);
        const used = new Set([...town.props.map((p) => p.kind), ...town.terrain]);
        const mine = [...Object.keys(pack.props), ...Object.keys(pack.terrain)].filter((id) => used.has(id));
        expect(mine.length).toBeGreaterThanOrEqual(10);
        const doors = Object.keys(town.places).filter((p) => p.endsWith('.door'));
        expect(doors.length).toBeGreaterThanOrEqual(2);
        const seen = reachable(town, town.places[doors[0]!]!);
        const lost = Object.entries(town.places)
          .filter(([, p]) => !isWalkable(town, p.tx, p.ty) || !seen.has(p.ty * town.w + p.tx))
          .map(([place, p]) => `${place} ${fmtTile(p)}`);
        expect(lost).toEqual([]);
      });
    });
  }
});
