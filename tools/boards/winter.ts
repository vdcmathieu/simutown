/** The winter pack in context: Frost Hollow at noon and after dark, with people for scale. */
import { frostHollow } from '../../src/towns/frost-hollow';
import type { Board } from '../pack';

const boards: Board[] = [
  {
    name: 'frost-hollow',
    town: frostHollow,
    hours: [12, 20.5],
    actors: [
      { character: 'ana', at: [9, 7] },
      { character: 'kofi', at: [17, 10], dir: 'left' },
    ],
  },
];

export default boards;
