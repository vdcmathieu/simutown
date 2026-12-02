/**
 * Boards for the industrial pack: Iron Yard with six townsfolk where they give scale and
 * test depth, at noon and after dusk, and a small corner of a yard, closer up, for what the
 * town has no room for: the blue warehouse, the blue container and a fence that turns a corner.
 */
import { ironYard } from '../../src/towns/iron-yard';
import { defineTown } from '../../src/world/town';
import type { Board } from '../pack';

/** The tile position that puts an actor's feet on a seat of a prop placed at tile (tx, ty). */
function onSeat(tx: number, ty: number, x: number, y: number): [number, number] {
  return [(tx * 16 + x - 8) / 16, ((ty + 1) * 16 + y - 12) / 16];
}

const corner = defineTown({
  name: 'Yard corner',
  terrain: `
    ggggggggggggggg
    ggggggggggggggg
    ccccccccccccccc
    ccccccccccccccc
    ccccccccccccccc
    ccccccccccccccc
    ccccccccccccccc
    ===============
    ggggggggggggggg
  `,
  legend: { g: 'grass', c: 'yard-concrete', '=': 'rail-bed' },
  props: [
    { kind: 'warehouse-blue', at: [0, 3] },
    { kind: 'container-blue', at: [7, 3] },
    { kind: 'oil-drum-blue', at: [10, 3] },
    { kind: 'floodlight', at: [6, 3] },
    // a fence that turns a corner, and a run that ends on a top post
    { kind: 'chain-fence-h-left', at: [7, 5] },
    { kind: 'chain-fence-h', at: [8, 5] },
    { kind: 'chain-fence-h', at: [9, 5] },
    { kind: 'chain-fence-h-right', at: [10, 5] },
    { kind: 'chain-fence-v', at: [10, 6] },
    { kind: 'chain-fence-v-top', at: [13, 3] },
    { kind: 'chain-fence-v', at: [13, 4] },
    { kind: 'chain-fence-v', at: [13, 5] },
    { kind: 'forklift', at: [3, 5] },
    { kind: 'warning-beacon', at: [12, 6] },
    { kind: 'tank-wagon', at: [0, 7] },
    { kind: 'goods-wagon', at: [3, 7] },
    { kind: 'buffer-stop', at: [7, 7] },
  ],
});

const boards: Board[] = [
  {
    name: 'iron-yard',
    town: ironYard,
    actors: [
      // at the factory door, for the scale of the works
      { character: 'noor', at: [1, 7] },
      // driving the forklift: its body hides his legs
      { character: 'idris', at: onSeat(14, 9, 12, -8), dir: 'right', pose: 'sit' },
      // behind the red container: only her head and shoulders show over it
      { character: 'ana', at: [17, 9] },
      // welding the end of the red container
      { character: 'emil', at: [15.2, 10], dir: 'right' },
      // under the crane, in front of the container on the hook
      { character: 'mira', at: [24, 10], dir: 'up' },
      // waiting at the barrier, in front of the gatehouse
      { character: 'raj', at: [25, 13], dir: 'up' },
    ],
  },
  {
    name: 'yard-corner',
    town: corner,
    zoom: 2,
    actors: [
      // behind the fence and in front of it
      { character: 'ana', at: [8, 4] },
      { character: 'kofi', at: [9, 6] },
      // beside the forklift, and at the warehouse door
      { character: 'idris', at: [3, 6], dir: 'right' },
      { character: 'noor', at: [4, 4] },
    ],
  },
];

export default boards;
