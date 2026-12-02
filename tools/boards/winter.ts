/** The winter pack in context: Frost Hollow at noon and after dark, with people for scale. */
import { frostHollow } from '../../src/towns/frost-hollow';
import type { Board } from '../pack';

const actors: Board['actors'] = [
  // beside the snowman
  { character: 'ana', at: [4, 9], dir: 'left' },
  // riding the sled: its seat is 13 px right of the sled's corner and 2 px below its base line
  { character: 'lin', at: [1.3125, 12.375], pose: 'sit' },
  // on the ice, beside the hole
  { character: 'kofi', at: [20, 11], dir: 'left' },
  // on the bench's left seat
  { character: 'otto', at: [23, 9.375], pose: 'sit' },
  // warming up beside the brazier
  { character: 'mira', at: [25, 11], dir: 'left' },
  // behind the decorated fir: its lower tiers hide his legs
  { character: 'bo', at: [27, 9] },
];

const boards: Board[] = [
  // the whole town, one screen
  { name: 'frost-hollow', town: frostHollow, hours: [12, 20.5], actors },
  // closer: the fireside and the wood yard, then the play corner
  { name: 'fireside', town: frostHollow, hours: [12, 20.5], zoom: 2, center: [22, 12.25], actors },
  { name: 'play-corner', town: frostHollow, hours: [12], zoom: 2, center: [7.5, 11.5], actors },
];

export default boards;
