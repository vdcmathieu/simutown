/**
 * The boards of the autumn pack: Maple Row with six townsfolk standing where they give
 * scale and test depth, at noon and at half past eight in the evening.
 */
import { mapleRow } from '../../src/towns/maple-row';
import type { Board } from '../pack';

const boards: Board[] = [
  {
    name: 'maple-row',
    town: mapleRow,
    hours: [12, 20.5],
    actors: [
      // at the harvest table: the seller at one end, a customer at the other
      { character: 'ana', at: [18, 6], dir: 'left' },
      { character: 'bo', at: [15, 6], dir: 'right' },
      // on the bench by the bonfire (the seat is 2 pixels in front of the bench's base line)
      { character: 'kofi', at: [19, 11.375], pose: 'sit' },
      // warming up beside the fire
      { character: 'lin', at: [17, 13], dir: 'right' },
      // beside the oak, for its height, and at the handles of the barrow of leaves
      { character: 'otto', at: [7, 12] },
      { character: 'mira', at: [10, 13], dir: 'left' },
    ],
  },
];

export default boards;
