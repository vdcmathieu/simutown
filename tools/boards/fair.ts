/**
 * Boards for the fair pack: Fair Green with townsfolk where they give scale and test
 * depth (on the swing and the seesaw, behind a stall, on the bandstand, on a painted
 * bench), and a close view of the lawn for the seats of the picnic table.
 */
import { fairProps } from '../../src/art/fair';
import { fairGreen } from '../../src/towns/fair-green';
import type { Board } from '../pack';

/** The tile position that puts an actor's feet on a seat of a placed prop. */
function seat(id: string, name: string): [number, number] {
  const placed = fairGreen.props.find((p) => (p.id ?? p.kind) === id)!;
  const s = fairProps[placed.kind]!.seats![name]!;
  return [(placed.tx * 16 + s.x - 8) / 16, ((placed.ty + 1) * 16 + s.y - 12) / 16];
}

const boards: Board[] = [
  {
    name: 'fair-green',
    town: fairGreen,
    actors: [
      { character: 'kofi', at: seat('swings', 'left'), pose: 'sit' },
      { character: 'lin', at: seat('seesaw', 'right'), pose: 'sit', dir: 'left' },
      { character: 'bo', at: [19, 3] },
      { character: 'ana', at: [15, 5], dir: 'up' },
      { character: 'mira', at: [17, 9] },
      { character: 'otto', at: seat('bench.red', 'left'), pose: 'sit' },
    ],
  },
  {
    name: 'fair-lawn',
    town: fairGreen,
    zoom: 2,
    center: [20, 12.5],
    actors: [
      { character: 'tomas', at: seat('picnic-table', 'back-left'), pose: 'sit' },
      { character: 'pia', at: seat('picnic-table', 'front-right'), pose: 'sit', dir: 'up' },
      { character: 'noor', at: [16, 9] },
      { character: 'raj', at: [18, 14], dir: 'right' },
      { character: 'zara', at: [25, 13] },
      { character: 'emil', at: [23, 10] },
    ],
  },
  {
    name: 'fair-playground',
    town: fairGreen,
    zoom: 2,
    center: [7.5, 11.5],
    actors: [
      { character: 'kofi', at: seat('swings', 'left'), pose: 'sit' },
      { character: 'lin', at: seat('seesaw', 'right'), pose: 'sit', dir: 'left' },
      { character: 'yuki', at: seat('seesaw', 'left'), pose: 'sit', dir: 'right' },
      { character: 'idris', at: [5, 10], dir: 'up' },
      { character: 'ana', at: [7, 12] },
      { character: 'emil', at: [1.5, 14.4], pose: 'sit' },
    ],
    hours: [12],
  },
];

export default boards;
