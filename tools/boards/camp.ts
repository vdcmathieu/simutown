/**
 * The boards of the camp pack: Pine Camp with six townsfolk standing where they give
 * scale and test depth, at noon and at half past eight in the evening.
 */
import { pineCamp } from '../../src/towns/pine-camp';
import type { Board } from '../pack';

const boards: Board[] = [
  {
    name: 'pine-camp',
    town: pineCamp,
    hours: [12, 20.5],
    actors: [
      // on the west log by the fire (the seat is 2 pixels in front of the log's base line)
      { character: 'kofi', at: [10, 9.375], pose: 'sit' },
      // warming up beside the fire
      { character: 'bo', at: [12, 10], dir: 'right' },
      // beside the doe, clear of the blue tent's ridge
      { character: 'ana', at: [12, 3], dir: 'right' },
      // in front of the hollow tree, for scale
      { character: 'otto', at: [2, 10] },
      // coming out of the cave
      { character: 'mira', at: [26, 5] },
      // on the stream bank, clear of the birch
      { character: 'lin', at: [18, 5], dir: 'right' },
    ],
  },
];

export default boards;
