/**
 * The winter pack: the town under snow, bright and crisp.
 *
 * Three grounds and the things that stand on them. Standing props are anchored at their
 * bottom-left corner and solid on their footprint; flat props lie under people.
 *
 * The grounds, with their priorities (the built-in ones run from dirt 0 to plank 8):
 *
 *   8.5  snow-path  trodden snow, for paths; no edge of its own
 *   9    snow       fresh snow; drifts over every ground below it in shallow tongues
 *   10   ice        a frozen pond, walkable; the pond's curved bank, with a snow lip
 *
 * Which grounds may touch:
 *
 *   snow       every built-in ground but water and basin (freeze the pond: use ice),
 *              and snow-path and ice
 *   snow-path  snow and ice; cobble, road and dirt end-on only (a path may run into
 *              paving across its width, never alongside it)
 *   ice        snow and snow-path, nothing else. Lay it as a blob, like a pond: at least
 *              two tiles across, its outline stepped one tile at a time.
 */
import type { Slot } from '../../core/palette';
import type { Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { iceShore, iceTiles, snowDrift, snowPathTiles, snowTiles } from './grounds';
import { snowyBareTree, snowyBush, snowyLog, snowyPine, snowyRock } from './nature-art';

/** What the pack's props stand on, on the contact sheet: snow. */
export const sheetBg: Slot = 'steel.5';

/** The winter grounds: `snow`, `snow-path` and `ice`. */
export const winterTerrain: Record<string, TerrainDef> = {
  'snow-path': { id: 'snow-path', variants: snowPathTiles, priority: 8.5 },
  snow: { id: 'snow', variants: snowTiles, priority: 9, fringe: snowDrift },
  ice: { id: 'ice', variants: iceTiles, priority: 10, fringe: iceShore },
};

/** A standing prop that blocks `w` tiles, starting at its origin tile. */
function solid(id: string, sprite: Sprite, w = 1, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite, footprint: { w, h: 1 }, ...extra };
}

const defs: PropDef[] = [
  // nature under snow. The pine's trunk stands in the middle of its two tiles.
  solid('snowy-pine', snowyPine, 2),
  solid('snowy-bare-tree', snowyBareTree),
  solid('snowy-bush', snowyBush),
  solid('snowy-rock', snowyRock),
  solid('snowy-log', snowyLog, 2),
];

/** The winter props, by id. */
export const winterProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));

/** Pieces whose outline is left open on a side, to join the next piece of a fence run. */
export const openSides: Record<string, ('top' | 'left' | 'right')[]> = {};
