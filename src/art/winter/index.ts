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
import { brazierFrames, brazierGlow, firewood, iceHole, iceLantern, iceLanternGlow } from './warm-art';
import { firLights, firLightsGlow } from './fir-art';
import { iceShore, iceTiles, snowDrift, snowPathTiles, snowTiles } from './grounds';
import { footprints, footprintsAcross, sled, sledBlue, sledTeal, snowballs, snowman, snowmanHat, snowPile } from './play-art';
import {
  snowyBench,
  snowyFenceH,
  snowyFenceHLeft,
  snowyFenceHRight,
  snowyFenceV,
  snowyFenceVTop,
  snowyLamp,
  snowyLampGlow,
} from './street-art';
import { snowyBareTree, snowyBush, snowyLog, snowyPine, snowyRock } from './nature-art';

/** What the pack's props stand on, on the contact sheet: snow. */
export const sheetBg: Slot = 'steel.5';

/** The winter grounds: `snow`, `snow-path` and `ice`. */
export const winterTerrain: Record<string, TerrainDef> = {
  'snow-path': { id: 'snow-path', variants: snowPathTiles, priority: 8.5 },
  snow: { id: 'snow', variants: snowTiles, priority: 9, fringe: snowDrift },
  ice: { id: 'ice', variants: iceTiles, priority: 10, fringe: iceShore },
};

/** A fence piece: waist-high, so its shadow is cast from the post, not from the box. */
function fence(id: string, sprite: Sprite): PropDef {
  return solid(id, sprite, 1, { castHeight: 12 });
}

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
  // play
  solid('snowman', snowman, 1, { places: { front: { dx: 0, dy: 1 } } }),
  solid('snowman-hat', snowmanHat, 1, { places: { front: { dx: 0, dy: 1 } } }),
  solid('snow-pile', snowPile, 2, { castHeight: 12 }),
  ...(['sled', 'sled-blue', 'sled-teal'] as const).map((id, i) =>
    // a rider sits on the deck, facing the viewer; `pull` is the tile at the curled front
    solid(id, [sled, sledBlue, sledTeal][i]!, 2, { seats: { seat: { x: 13, y: 2 } }, places: { pull: { dx: 2, dy: 0 } } }),
  ),
  solid('snowballs', snowballs, 1, { places: { front: { dx: 0, dy: 1 } } }),
  // a trail going up or down the tile, and one crossing it
  { id: 'snow-footprints', sprite: footprints, flat: true },
  { id: 'snow-footprints-across', sprite: footprintsAcross, flat: true },
  // the street under snow
  solid('snowy-lamp', snowyLamp, 1, {
    emissive: snowyLampGlow,
    lights: [{ dx: 8, dy: -25, radius: 44, slot: 'ochre.2', flicker: 0.1 }],
  }),
  solid('snowy-bench', snowyBench, 2, {
    places: { left: { dx: 0, dy: 1 }, right: { dx: 1, dy: 1 } },
    // feet land 2 px in front of the base line, so the sitter is drawn over the seat
    seats: { left: { x: 8, y: 2 }, right: { x: 24, y: 2 } },
  }),
  // A run is snowy-fence-h-left, any number of snowy-fence-h, then snowy-fence-h-right;
  // a north-south run is snowy-fence-v pieces under a snowy-fence-v-top or a corner piece.
  fence('snowy-fence-h', snowyFenceH),
  fence('snowy-fence-h-left', snowyFenceHLeft),
  fence('snowy-fence-h-right', snowyFenceHRight),
  fence('snowy-fence-v', snowyFenceV),
  fence('snowy-fence-v-top', snowyFenceVTop),
  // warmth and light
  solid('brazier', brazierFrames[0]!, 1, {
    anim: { frames: brazierFrames, fps: 3 },
    emissive: brazierGlow,
    lights: [{ dx: 8, dy: -13, radius: 42, slot: 'ochre.1', flicker: 0.35 }],
    places: { front: { dx: 0, dy: 1 }, left: { dx: -1, dy: 0 }, right: { dx: 1, dy: 0 } },
    castHeight: 12,
  }),
  solid('ice-lantern', iceLantern, 1, {
    emissive: iceLanternGlow,
    lights: [{ dx: 8, dy: -6, radius: 26, slot: 'ochre.2', flicker: 0.2 }],
  }),
  // the fir on the green, under snow; the small one in a pot for a room is the interior kit's `decorated-fir`
  solid('fir-lights', firLights, 2, {
    emissive: firLightsGlow,
    lights: [
      { dx: 16, dy: -41, radius: 10, slot: 'ochre.3', ground: false },
      { dx: 16, dy: -18, radius: 34, slot: 'ochre.2', flicker: 0.05 },
    ],
    places: { front: { dx: 0, dy: 1 } },
  }),
  solid('snowy-woodpile', firewood, 2),
  // on the ice: solid, so nobody walks into the water
  { id: 'ice-hole', sprite: iceHole, flat: true, footprint: { w: 1, h: 1 }, places: { front: { dx: 0, dy: 1 }, side: { dx: 1, dy: 0 } } },
];

/** The winter props, by id. */
export const winterProps: Record<string, PropDef> = Object.fromEntries(defs.map((d) => [d.id, d]));

/** Pieces whose outline is left open on a side, to join the next piece of a fence run. */
export const openSides: Record<string, ('top' | 'left' | 'right')[]> = {
  'snowy-fence-h': ['left', 'right'],
  'snowy-fence-h-left': ['right'],
  'snowy-fence-h-right': ['left'],
  'snowy-fence-v': ['top'],
};
