/**
 * Boards for the garden pack: Blossom Court at noon and at dusk, with six townsfolk who
 * give scale and test depth, and a close view of the gate for the smaller pieces.
 */
import { blossomCourt } from '../../src/towns/blossom-court';
import type { Board } from '../pack';

const boards: Board[] = [
  {
    name: 'blossom-court',
    town: blossomCourt,
    actors: [
      // on the west bench, under the blossom
      { character: 'pia', at: [7, 7.375], pose: 'sit' },
      // behind the pink tree: its canopy hides her body and her head shows above it
      { character: 'mira', at: [4, 7] },
      // at the glasshouse door, between the lemon trees
      { character: 'bo', at: [14, 5], dir: 'up' },
      // beside the bird bath, looking at it
      { character: 'kofi', at: [7, 14], dir: 'left' },
      // walking in under the rose arch
      { character: 'ana', at: [14, 15], dir: 'up', pose: 'walk' },
      // beside the statue, for its height
      { character: 'raj', at: [23, 12], dir: 'left' },
    ],
    hours: [12, 20.5],
  },
  {
    name: 'gate',
    town: blossomCourt,
    zoom: 2,
    center: [14, 12],
    actors: [
      { character: 'ana', at: [14, 15], dir: 'up', pose: 'walk' },
      { character: 'lin', at: [13, 13] },
      { character: 'emil', at: [17, 13], dir: 'left' },
    ],
    hours: [12, 20.5],
  },
];

export default boards;
