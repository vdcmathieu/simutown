/**
 * The works of the industrial pack, each a spec for `makeShed`: the factory under its
 * sawtooth roof and chimney stack, the sheet-metal warehouse in two colours, the workshop
 * with its roller door half open, and the gatehouse beside the entrance.
 */
import type { PropDef } from '../../core/types';
import { makeShed, type ShedSpec } from './sheds';

const warehouse = (id: string, wall: 'teal' | 'blue', roller: 'yellow' | 'red'): ShedSpec => ({
  id,
  width: 6,
  wallH: 46,
  wall,
  roller: { at: 1, w: 3, h: 32, paint: roller },
  door: { at: 4, paint: 'slate' },
  roof: [{ piece: 'vent', x: 14 }, { piece: 'unit', x: 58 }],
  depth: 2,
});

/** The buildings a `makeShed` spec can describe, by id. */
export const shedSpecs: ShedSpec[] = [
  // The landmark: brick, three teeth of glass and a stack nearly six tiles tall.
  {
    id: 'factory',
    width: 8,
    wallH: 46,
    wall: 'brick',
    accent: 'steel.5',
    sawtooth: { teeth: 3, lit: [0, 2] },
    door: { at: 1, paint: 'blue' },
    windows: [{ x: 37, w: 24, lit: [0, 2] }],
    roller: { at: 4, w: 2, h: 28, paint: 'teal' },
    chimney: 92,
    depth: 2,
  },
  warehouse('warehouse', 'teal', 'yellow'),
  warehouse('warehouse-blue', 'blue', 'red'),
  // Yellow sheet metal, and the red door rolled half up on a lit bay.
  {
    id: 'workshop',
    width: 5,
    wallH: 46,
    wall: 'yellow',
    roller: { at: 1, w: 2, h: 30, paint: 'red', open: 15 },
    door: { at: 3, paint: 'red' },
    roof: [{ piece: 'tank', x: 54 }],
    depth: 2,
  },
  // A tiny office of two floors: the porter's window below, a band of glass above.
  {
    id: 'gatehouse',
    width: 3,
    wallH: 48,
    wall: 'plaster',
    accent: 'teal.1',
    upper: [{ lit: [1, 2] }],
    door: { at: 1, paint: 'teal' },
    windows: [{ x: 3, w: 12, pane: 6, lit: [0, 1] }, { x: 34, w: 12, pane: 6 }],
    roof: [{ piece: 'vent', x: 30 }],
    depth: 2,
  },
];

/** The sheds, built. */
export const shedProps: Record<string, PropDef> = Object.fromEntries(shedSpecs.map((s) => [s.id, makeShed(s)]));
