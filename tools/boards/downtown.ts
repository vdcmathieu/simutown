/**
 * Boards for the downtown pack: Tower Plaza with seven townsfolk where they give scale and
 * test depth, at noon and after dusk; and a side street with what the plaza has no room for.
 */
import { towerPlaza } from '../../src/towns/tower-plaza';
import { defineTown } from '../../src/world/town';
import type { Board } from '../pack';

/** The tile position that puts an actor's feet on a seat of a prop placed at tile (tx, ty). */
function onSeat(tx: number, ty: number, x: number, y: number): [number, number] {
  return [(tx * 16 + x - 8) / 16, ((ty + 1) * 16 + y - 12) / 16];
}

// A side street: the brick office, with the props that did not fit on the plaza.
const sideStreet = defineTown({
  name: 'Side Street',
  legend: { g: 'grass', p: 'pavement', a: 'asphalt' },
  terrain: `
    gggggggggggggggg
    gggggggggggggggg
    gggggggggggggggg
    gggggggggggggggg
    gggggggggggggggg
    gggggggggggggggg
    pppppppppppppppp
    aaaaaaaaaaaaaaaa
    aaaaaaaaaaaaaaaa
  `,
  props: [
    { kind: 'brick-office', at: [2, 5] },
    { kind: 'canteen', at: [8, 5] },
    { kind: 'street-light', at: [7, 6] },
    { kind: 'fire-hydrant', at: [1, 6] },
    { kind: 'recycling-bins', at: [13, 6] },
    { kind: 'bollard-row', at: [14, 6] },
    { kind: 'bollard-row', at: [15, 6] },
    { kind: 'car-red', at: [3, 7] },
    { kind: 'taxi', at: [9, 8] },
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((x) => ({ kind: 'lane-line', at: [x, 7] as [number, number] })),
  ],
});

const boards: Board[] = [
  {
    name: 'tower-plaza',
    town: towerPlaza,
    actors: [
      // at the tower's door, and walking behind the water wall
      { character: 'ana', at: [2, 10] },
      { character: 'otto', at: [13, 9], dir: 'right' },
      // the vendor behind the coffee cart and a customer in front of it
      { character: 'bo', at: [17, 9] },
      { character: 'mira', at: [17, 11], dir: 'up' },
      // waiting in the bus shelter, and on the plaza bench
      { character: 'pia', at: onSeat(5, 11, 24, 2), pose: 'sit' },
      { character: 'kofi', at: onSeat(22, 9, 8, 2), pose: 'sit' },
      // on the free row behind the office block, half out at its east end: the block hides the rest
      { character: 'lin', at: [15.6, 4], dir: 'right' },
    ],
  },
  {
    name: 'side-street',
    town: sideStreet,
    zoom: 2,
    center: [8, 4.8],
    actors: [
      { character: 'lin', at: [4, 6] },
      { character: 'otto', at: [12, 6], dir: 'left' },
      // on the free rows behind the brick office and the canteen, half out at one end
      { character: 'ana', at: [1.5, 2], dir: 'left' },
      { character: 'mira', at: [12.6, 3], dir: 'right' },
    ],
  },
];

export default boards;
