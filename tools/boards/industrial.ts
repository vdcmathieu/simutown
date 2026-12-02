/**
 * Boards for the industrial pack: Iron Yard with six townsfolk where they give scale and
 * test depth, at noon and after dusk.
 */
import { ironYard } from '../../src/towns/iron-yard';
import type { Board } from '../pack';

/** The tile position that puts an actor's feet on a seat of a prop placed at tile (tx, ty). */
function onSeat(tx: number, ty: number, x: number, y: number): [number, number] {
  return [(tx * 16 + x - 8) / 16, ((ty + 1) * 16 + y - 12) / 16];
}

const boards: Board[] = [
  {
    name: 'iron-yard',
    town: ironYard,
    actors: [
      // at the factory door, for the scale of the works
      { character: 'bo', at: [1, 7] },
      // driving the forklift: the body hides his legs
      { character: 'otto', at: onSeat(14, 9, 11, -3), dir: 'right', pose: 'sit' },
      // behind the red container: only her head shows over it
      { character: 'ana', at: [17, 9] },
      // welding at the end of the teal container
      { character: 'kofi', at: [21.6, 9], dir: 'left' },
      // under the crane, beside the container on the hook
      { character: 'mira', at: [23, 10], dir: 'up' },
      // waiting at the barrier, in front of the gatehouse
      { character: 'lin', at: [25, 13], dir: 'up' },
    ],
  },
];

export default boards;
