/**
 * Boards for the harbor pack: Gull Harbor with six townsfolk where they give scale and test
 * depth, at noon and after dusk.
 */
import { gullHarbor } from '../../src/towns/gull-harbor';
import type { Board } from '../pack';

/** The tile position that puts an actor's feet on a seat of a prop placed at tile (tx, ty). */
function onSeat(tx: number, ty: number, x: number, y: number): [number, number] {
  return [(tx * 16 + x - 8) / 16, ((ty + 1) * 16 + y - 12) / 16];
}

const boards: Board[] = [
  {
    name: 'gull-harbor',
    town: gullHarbor,
    actors: [
      // behind the fish stall and in front of it
      { character: 'bo', at: [16, 4] },
      { character: 'ana', at: [16, 6], dir: 'up' },
      // on the pier, beside the moored boat, and sitting in it
      { character: 'otto', at: [9, 11], dir: 'right' },
      { character: 'kofi', at: onSeat(10, 11, 21, -9), pose: 'sit' },
      // on a deck chair under an umbrella, and beside the sandcastle
      { character: 'mira', at: onSeat(23, 10, 8, 1), pose: 'sit' },
      { character: 'lin', at: [22, 14], dir: 'left' },
    ],
  },
];

export default boards;
