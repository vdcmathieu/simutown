import type { ArtRegistry, PropDef, TerrainDef } from '../core/types';
import { autumnProps, autumnTerrain } from './autumn';
import { buildings } from './buildings';
import { campProps, campTerrain } from './camp';
import { characters } from './characters';
import { downtownProps, downtownTerrain } from './downtown';
import { fairProps, fairTerrain } from './fair';
import { farmProps, farmTerrain } from './farm';
import { gardenProps, gardenTerrain } from './garden';
import { harborProps, harborTerrain } from './harbor';
import { industrialProps, industrialTerrain } from './industrial';
import { interiorProps, interiorTerrain } from './interior';
import { natureProps } from './nature';
import { streetProps } from './street';
import { terrain } from './terrain';
import { emotes, font } from './ui';
import { winterProps, winterTerrain } from './winter';

export { buildings, characters, emotes, font, interiorProps, interiorTerrain, natureProps, streetProps, terrain };

/**
 * The expansion packs: one folder of art per setting or season, each with a one-screen town
 * in `src/towns/` that shows it off. `pnpm sheet <pack>` draws a pack, and
 * `pnpm tsx tools/pack.ts <pack>` also lints it and renders its boards.
 */
export const packs: Record<string, { props: Record<string, PropDef>; terrain: Record<string, TerrainDef> }> = {
  autumn: { props: autumnProps, terrain: autumnTerrain },
  winter: { props: winterProps, terrain: winterTerrain },
  garden: { props: gardenProps, terrain: gardenTerrain },
  harbor: { props: harborProps, terrain: harborTerrain },
  farm: { props: farmProps, terrain: farmTerrain },
  fair: { props: fairProps, terrain: fairTerrain },
  camp: { props: campProps, terrain: campTerrain },
  downtown: { props: downtownProps, terrain: downtownTerrain },
  industrial: { props: industrialProps, terrain: industrialTerrain },
};
const packList = Object.values(packs);

// The kits scene authors use to make their own art.
export { makeBuilding } from './buildings';
export type { BuildingSpec } from './buildings';
export { CHARACTER_OPTIONS, makeCharacter, person, townsfolk } from './characters';
export type { CharacterSpec, PersonSpec, Townsperson } from './characters';
// The helpers for new grounds (docs/making-art.md): marks on a flat tile, and the usual edges.
export { ground } from './terrain/ground';
export { driftEdge, recolorFringe, straightEdge, turf } from './terrain/edges';

/** The built-in art: everything Simutown can draw out of the box. */
export const art: ArtRegistry = {
  terrain: Object.assign({}, terrain, interiorTerrain, ...packList.map((p) => p.terrain)),
  props: Object.assign({}, natureProps, streetProps, buildings, interiorProps, ...packList.map((p) => p.props)),
  characters,
  emotes,
  font,
};
