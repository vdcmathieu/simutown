/**
 * Boards for the fair pack: Fair Green with townsfolk where they give scale and test
 * depth (on the swing and the seesaw, behind a stall, on the bandstand, on a painted
 * bench, under the kite), and close views of the bandstand, the lawn and the playground.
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

/** The tile of a place of a placed prop, such as the kite's `flyer`. */
function place(name: string): [number, number] {
  const p = fairGreen.places[name]!;
  return [p.tx, p.ty];
}

const boards: Board[] = [
  {
    name: 'fair-green',
    town: fairGreen,
    actors: [
      { character: 'kofi', at: place('kite.flyer'), pose: 'wave', dir: 'right' },
      { character: 'lin', at: seat('swings', 'left'), pose: 'sit' },
      { character: 'bo', at: place('market.cheese.vendor') },
      { character: 'ana', at: place('market.flowers.front'), dir: 'up' },
      { character: 'mira', at: place('bandstand.stage') },
      { character: 'otto', at: seat('bench.red', 'left'), pose: 'sit' },
    ],
  },
  {
    name: 'fair-bandstand',
    town: fairGreen,
    zoom: 2,
    center: [18.5, 10.5],
    actors: [
      { character: 'mira', at: place('bandstand.stage') },
      { character: 'emil', at: place('bandstand.stage-right') },
      { character: 'idris', at: [19, 12], dir: 'up' },
      { character: 'yuki', at: seat('bench.white', 'right'), pose: 'sit' },
      { character: 'raj', at: [23, 6], dir: 'left' },
      { character: 'noor', at: [14, 12], dir: 'right' },
    ],
  },
  {
    name: 'fair-lawn',
    town: fairGreen,
    zoom: 2,
    center: [21, 12.75],
    actors: [
      { character: 'tomas', at: seat('picnic-table', 'back-left'), pose: 'sit' },
      { character: 'pia', at: seat('picnic-table', 'back-right'), pose: 'sit' },
      { character: 'raj', at: place('maypole.left'), dir: 'right' },
      { character: 'ana', at: place('maypole.right'), dir: 'left' },
      { character: 'zara', at: place('carousel.left'), dir: 'right' },
      { character: 'lin', at: [16, 14.6], pose: 'sit' },
    ],
  },
  {
    name: 'fair-playground',
    town: fairGreen,
    zoom: 2,
    center: [7.5, 11.5],
    actors: [
      { character: 'kofi', at: place('kite.flyer'), pose: 'wave', dir: 'right' },
      { character: 'lin', at: seat('swings', 'left'), pose: 'sit' },
      { character: 'ana', at: seat('seesaw', 'right'), pose: 'sit', dir: 'left' },
      { character: 'yuki', at: seat('seesaw', 'left'), pose: 'sit', dir: 'right' },
      { character: 'idris', at: [5, 10], dir: 'up' },
      { character: 'emil', at: [1.5, 14.4], pose: 'sit' },
    ],
    hours: [12],
  },
];

export default boards;
