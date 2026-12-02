/**
 * Boards for the industrial pack: Iron Yard with six townsfolk where they give scale and
 * test depth, at noon and after dusk, and a small corner of a yard, closer up, for what the
 * town has no room for: the blue warehouse, the blue container, a fence that turns a corner
 * and a siding with a buffer stop at each end.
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
    cccccccccccccgg
    cccccccccccccgg
    cccccccccccccgg
    cccccccccccccgg
    cccccccccccccgg
    ========ggggggg
    ggggggggggggggg
  `,
  legend: { g: 'grass', c: 'yard-concrete', '=': 'rail-bed' },
  props: [
    { kind: 'warehouse-blue', at: [0, 3] },
    { kind: 'floodlight', at: [7, 3] },
    // the fence along the north edge of the yard turns the corner and runs down its east edge
    { kind: 'chain-fence-h-left', at: [7, 2] },
    { kind: 'chain-fence-h', at: [8, 2] },
    { kind: 'chain-fence-h', at: [9, 2] },
    { kind: 'chain-fence-h', at: [10, 2] },
    { kind: 'chain-fence-h', at: [11, 2] },
    { kind: 'chain-fence-h-right', at: [12, 2] },
    { kind: 'chain-fence-v', at: [12, 3] },
    { kind: 'chain-fence-v', at: [12, 4] },
    { kind: 'chain-fence-v', at: [12, 5] },
    { kind: 'chain-fence-v', at: [12, 6] },
    { kind: 'container-blue', at: [8, 5] },
    { kind: 'oil-drum-blue', at: [11, 4] },
    { kind: 'forklift', at: [5, 4] },
    { kind: 'warning-beacon', at: [11, 6] },
    // a siding closed at both ends
    { kind: 'buffer-stop-left', at: [0, 7] },
    { kind: 'tank-wagon', at: [1, 7] },
    { kind: 'goods-wagon', at: [4, 7] },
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
      { character: 'idris', at: onSeat(13, 8, 10, -8), dir: 'right', pose: 'sit' },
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
      // close behind the fence, on the grass, and in front of it
      { character: 'ana', at: [9, 1.6] },
      { character: 'kofi', at: [10, 3] },
      // driving the forklift, and at the warehouse door
      { character: 'idris', at: onSeat(5, 4, 10, -8), dir: 'right', pose: 'sit' },
      { character: 'noor', at: [4, 4] },
      // at the goods wagon's `side` place: on the yard side of the wagon and in full view
      { character: 'emil', at: [7, 6], dir: 'left' },
    ],
  },
];

export default boards;
