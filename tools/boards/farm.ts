/**
 * The boards of the farm pack: Orchard Farm with six townsfolk standing where they give
 * scale and test depth, at noon and at half past eight in the evening.
 */
import { orchardFarm } from '../../src/towns/orchard-farm';
import type { Board } from '../pack';

const boards: Board[] = [
  {
    name: 'orchard-farm',
    town: orchardFarm,
    hours: [12, 20.5],
    actors: [
      // beside the pump, and at the door of the windmill
      { character: 'ana', at: [9, 6], dir: 'left' },
      { character: 'otto', at: [16, 6] },
      // behind the haystack: only the head should show over the hay
      { character: 'kofi', at: [12, 7] },
      // on the yard side of the gate, and in the paddock beside the cow
      { character: 'tomas', at: [5, 9] },
      { character: 'mira', at: [3, 13], dir: 'left' },
      // on the bench by the pond (the seat is 2 pixels in front of the bench's base line)
      { character: 'lin', at: [13, 10.375], pose: 'sit' },
    ],
  },
];

export default boards;
