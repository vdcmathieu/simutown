/**
 * The industrial pack: a works at the edge of town on a clear day. Painted metal in strong
 * colours on pale concrete: a factory with a chimney stack, warehouses, a goods yard with
 * containers, and a rail siding.
 *
 * The buildings are painted by code (`makeShed` in sheds.ts, tanks.ts) from small specs;
 * everything else is a text grid in the `*-art.ts` files, anchored here at its bottom-left
 * corner, [0, h].
 *
 * Two new grounds (the priorities of the built-in ones are in `src/art/terrain/index.ts`):
 *
 *   1.5   yard-concrete  pale slabs in a broken bond. Above cobble and dirt, on which it draws a kerb
 *                        line; below road, which draws its own kerb on it, and below the
 *                        grass kinds, whose turf creeps over it. It may touch: grass kinds,
 *                        road, cobble, soil, sand, plank, rail-bed; dirt end-on only.
 *   1.75  rail-bed       ballast, sleepers and two rails running left to right, one track
 *                        per row of tiles. Its ballast drifts over yard-concrete; turf
 *                        creeps over it. It may touch: yard-concrete and the grass kinds.
 *                        Keep it a tile away from road, cobble and everything else.
 */
import type { Slot } from '../../core/palette';
import { recolor, sprite, type Sprite } from '../../core/sprite';
import type { PropDef, TerrainDef } from '../../core/types';
import { driftEdge, straightEdge } from '../terrain/edges';
import { shedProps } from './buildings';
import { gantryCrane, stackSmoke } from './crane';
import { barrierArmArt, chainFenceHArt, chainFenceHLeftArt, chainFenceHRightArt, chainFenceVArt, chainFenceVTopArt, yardGateArt } from './fence-art';
import { beaconArt, bufferStopArt, bufferStopLeftArt, floodlightArt, sparkArts } from './gear-art';
import { concreteTiles, railTiles } from './ground';
import { storageTank, waterTower } from './tanks';
import { forklift, goodsWagon, lorry, tankWagon } from './vehicles';
import { barrierArt, coneArt, containerArt, hazardStripesArt, oilDrumArt, palletBoxesArt } from './yard-art';

/** A text grid as a sprite anchored at its bottom-left corner. */
function standing(art: string): Sprite {
  const rows = art.split('\n').filter((r) => r.trim() !== '').length;
  return sprite(art, { anchor: [0, rows] });
}

/** A solid prop one tile deep and as wide as its sprite. */
function solid(id: string, s: Sprite, extra: Partial<PropDef> = {}): PropDef {
  return { id, sprite: s, footprint: { w: s.w / 16, h: 1 }, ...extra };
}

type Repaint = Partial<Record<Slot, Slot>>;
// The brick ramp of a red drawing, repainted ramp for ramp.
const BLUE: Repaint = { 'brick.0': 'sky.0', 'brick.1': 'sky.1', 'brick.2': 'sky.2' };
const YELLOW: Repaint = { 'brick.0': 'ochre.1', 'brick.1': 'ochre.2', 'brick.2': 'ochre.3' };
const TEAL: Repaint = { 'brick.0': 'teal.0', 'brick.1': 'teal.1', 'brick.2': 'teal.1' };

const container = standing(containerArt);
const drum = standing(oilDrumArt);

/** One sprite standing on another of the same width: `top` covers the first `overlap` rows of `bottom`. */
function stacked(top: Sprite, bottom: Sprite, overlap: number): Sprite {
  const h = top.h + bottom.h - overlap;
  const px = new Uint8Array(top.w * h);
  px.set(bottom.px, (top.h - overlap) * top.w);
  px.set(top.px, 0);
  return { w: top.w, h, px, ax: 0, ay: h };
}

/** A chain-link fence piece: waist-high, so its shadow is cast from the 12-pixel post. */
function fence(id: string, art: string): PropDef {
  return solid(id, standing(art), { castHeight: 12 });
}

/** The lit look of a grid: every character in `glass` becomes the letter it maps to, the rest goes clear. */
function glow(art: string, glass: Record<string, string>): Sprite {
  return standing(art.replace(/[^\s]/g, (ch) => glass[ch] ?? '.'));
}

const beacon = standing(beaconArt);
// the lamp between flashes: every tone one step down
const beaconDim = recolor(beacon, { 'ochre.2': 'ochre.1', 'ochre.1': 'ochre.0', 'steel.5': 'ochre.2' });
const sparks = sparkArts.map(standing);

/**
 * The props of the industrial pack.
 *
 * Works (footprints two tiles deep, a `door` place under the door and a `dock` place under
 * the roller door): `factory` with its sawtooth roof and chimney stack, `warehouse` and
 * `warehouse-blue`, `workshop`, and the two-floor `gatehouse`. `storage-tank` (place `valve`)
 * and `water-tower` are painted the same way. `factory-smoke` is three animated puffs for the
 * top of the stack.
 * Goods: `container` in four colours and `container-stack`, `pallet-boxes`, `oil-drum` in
 * three colours. Machines: `forklift` (a `seat` for its driver, a `side` place), `lorry`,
 * `gantry-crane` (place `hook`; only its left leg is solid), and for a `rail-bed` siding
 * `goods-wagon` (places `load` behind its door and `side` past its end), `tank-wagon`, and
 * `buffer-stop` for the right-hand end of the track with `buffer-stop-left` for the other.
 * The boundary: `chain-fence-h-left`, `chain-fence-h`, `chain-fence-h-right`, `chain-fence-v`
 * and `chain-fence-v-top`, which join like the wooden fence; `yard-gate`; `barrier-arm`
 * (place `front`). Lights and signs: `floodlight` and `warning-beacon` glow at dusk,
 * `welding-spark` flickers; `traffic-cone`, `hazard-barrier` and the flat `hazard-stripes`.
 */
export const industrialProps: Record<string, PropDef> = {
  ...shedProps,
  'storage-tank': storageTank('storage-tank', 'yellow'),
  'water-tower': waterTower('water-tower'),
  // containers: three tiles long, in four colours, and two stacked
  container: solid('container', container),
  'container-blue': solid('container-blue', recolor(container, BLUE)),
  'container-teal': solid('container-teal', recolor(container, TEAL)),
  'container-yellow': solid('container-yellow', recolor(container, YELLOW)),
  'container-stack': solid('container-stack', stacked(recolor(container, YELLOW), recolor(container, BLUE), 5), { castHeight: 40 }),
  'pallet-boxes': solid('pallet-boxes', standing(palletBoxesArt)),
  'oil-drum': solid('oil-drum', drum),
  'oil-drum-blue': solid('oil-drum-blue', recolor(drum, BLUE)),
  'oil-drum-yellow': solid('oil-drum-yellow', recolor(drum, YELLOW)),
  'traffic-cone': solid('traffic-cone', standing(coneArt), { castHeight: 8 }),
  'hazard-barrier': solid('hazard-barrier', standing(barrierArt), { castHeight: 10 }),
  forklift: forklift('forklift', 'yellow'),
  lorry: lorry('lorry', 'red'),
  'goods-wagon': goodsWagon('goods-wagon', 'red'),
  'tank-wagon': tankWagon('tank-wagon', 'teal'),
  'gantry-crane': gantryCrane('gantry-crane', 'blue'),
  'factory-smoke': stackSmoke('factory-smoke'),
  // the boundary: a chain-link fence that joins like the wooden one, a sliding gate, a barrier arm
  'chain-fence-h': fence('chain-fence-h', chainFenceHArt),
  'chain-fence-h-left': fence('chain-fence-h-left', chainFenceHLeftArt),
  'chain-fence-h-right': fence('chain-fence-h-right', chainFenceHRightArt),
  'chain-fence-v': fence('chain-fence-v', chainFenceVArt),
  'chain-fence-v-top': fence('chain-fence-v-top', chainFenceVTopArt),
  'yard-gate': solid('yard-gate', standing(yardGateArt), { castHeight: 12 }),
  // only the cabinet is solid: the arm is lowered, and people walk round its end
  'barrier-arm': { id: 'barrier-arm', sprite: standing(barrierArmArt), footprint: { w: 1, h: 1 }, places: { front: { dx: 1, dy: 1 } }, castHeight: 12 },
  // the stops at the ends of a siding: `buffer-stop` at its right-hand end, `buffer-stop-left` at its left-hand end
  'buffer-stop': solid('buffer-stop', standing(bufferStopArt), { castHeight: 10 }),
  'buffer-stop-left': solid('buffer-stop-left', standing(bufferStopLeftArt), { castHeight: 10 }),
  // lights: the mast floods the yard at dusk, the beacon blinks
  floodlight: solid('floodlight', standing(floodlightArt), {
    emissive: glow(floodlightArt, { c: 'r', b: 'q' }),
    lights: [{ dx: 8, dy: -51, radius: 72, slot: 'ochre.3' }],
  }),
  'warning-beacon': solid('warning-beacon', beacon, {
    anim: { frames: [beacon, beaconDim], fps: 1.5 },
    emissive: glow(beaconArt, { q: 'q', p: 'p', 5: 'r' }),
    lights: [{ dx: 8, dy: -14, radius: 20, slot: 'ochre.1', flicker: 0.4 }],
    castHeight: 12,
  }),
  // no ink, no footprint, no shadow: put it on a free tile beside what is being welded
  'welding-spark': {
    id: 'welding-spark',
    sprite: sparks[0]!,
    anim: { frames: [sparks[0]!, sparks[1]!, sparks[2]!, sparks[1]!], fps: 4 },
    emissive: sparks[1]!,
    lights: [{ dx: 8, dy: -9, radius: 18, slot: 'ochre.3', flicker: 0.6 }],
    flat: true,
    castHeight: 0,
  },
  'hazard-stripes': { id: 'hazard-stripes', sprite: standing(hazardStripesArt), flat: true },
};

/** The grounds of the industrial pack: `yard-concrete` and `rail-bed`. Their priorities and neighbours are at the top of this file. */
export const industrialTerrain: Record<string, TerrainDef> = {
  'yard-concrete': { id: 'yard-concrete', variants: concreteTiles, priority: 1.5, fringe: straightEdge('steel.3', 'steel.2') },
  'rail-bed': { id: 'rail-bed', variants: railTiles, priority: 1.75, fringe: driftEdge('cream.0', 'wood.2') },
};

/** Pieces whose outline is left open where they join the next piece of a run. */
export const openSides: Record<string, ('top' | 'left' | 'right')[]> = {
  'chain-fence-h': ['left', 'right'],
  'chain-fence-h-left': ['right'],
  'chain-fence-h-right': ['left'],
  'chain-fence-v': ['top'],
};

/** What the pack's props stand on, on the contact sheet: yard concrete. */
export const sheetBg: Slot = 'steel.4';
