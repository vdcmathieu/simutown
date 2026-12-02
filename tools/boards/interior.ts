/**
 * The boards of the interior pack: six furnished rooms, each with two or three townsfolk,
 * one of them seated where the room has a seat, at noon and at nine in the evening.
 *
 * Every room is built the way src/towns/willow-square-rooms.ts builds its rooms: a border
 * of ink, a back wall two rows high and five rows of floor, at most 14 tiles wide.
 */
import type { Town } from '../../src/core/types';
import { defineTown, type PropSpec } from '../../src/world/town';
import type { Board } from '../pack';

/** A room `width` tiles wide: ink, two rows of wall, five rows of floor (rows 3 to 7), ink. */
function room(name: string, width: number, [wall, base, floor]: [string, string, string], props: PropSpec[]): Town {
  const row = (ch: string) => `#${ch.repeat(width)}#`;
  return defineTown({
    name,
    indoor: true,
    terrain: [row('#'), row('W'), row('B'), ...Array<string>(5).fill(row('.')), row('#')].join('\n'),
    legend: { '#': 'ink', W: wall, B: base, '.': floor },
    props,
  });
}

type Actor = NonNullable<Board['actors']>[number];
/** Someone seated: on the seat `[x, y]` (pixels from the anchor) of a prop at tile `[tx, ty]`. */
const seated = (character: string, [tx, ty]: [number, number], [x, y]: [number, number], dir: Actor['dir'] = 'down'): Actor => ({
  character,
  at: [tx + (x - 8) / 16, ty + (y + 4) / 16],
  dir,
  pose: 'sit',
});

const surgery = room('Surgery', 13, ['wall-tile', 'wall-tile-base', 'floor-tile'], [
  { kind: 'medicine-cabinet', at: [3, 2] },
  { kind: 'wall-clock', at: [5, 2] },
  { kind: 'window-wide', at: [6, 2] },
  { kind: 'wall-lamp', at: [9, 2] },
  { kind: 'wall-mirror', at: [12, 2] },
  { kind: 'surgery-bed', at: [1, 4] },
  { kind: 'surgery-bed', at: [4, 4] },
  { kind: 'candle-table', at: [6, 3] },
  { kind: 'chair', at: [7, 4] },
  { kind: 'teacher-desk', at: [7, 5] },
  { kind: 'folding-screen', at: [10, 3] },
  { kind: 'bathtub', at: [12, 3] },
  { kind: 'rug-round-blue', at: [10, 7] },
  { kind: 'potted-plant', at: [1, 7] },
  { kind: 'doormat', at: [5, 7] },
]);

const smithy = room('Smithy', 12, ['wall-plaster', 'wall-brick-base', 'floor-stone'], [
  { kind: 'forge', at: [1, 3] },
  { kind: 'tool-rack', at: [4, 2] },
  { kind: 'window', at: [7, 2] },
  { kind: 'wall-lamp', at: [9, 2] },
  { kind: 'grindstone', at: [8, 3] },
  { kind: 'keg-stand', at: [12, 3] },
  { kind: 'anvil', at: [4, 5] },
  { kind: 'workbench', at: [9, 5] },
  { kind: 'doormat', at: [6, 7] },
]);

const barn = room('Barn', 14, ['wall-log', 'wall-log-base', 'floor-straw'], [
  { kind: 'window', at: [3, 2] },
  { kind: 'wall-lamp', at: [6, 2] },
  { kind: 'tool-rack', at: [8, 2] },
  { kind: 'hay-heap', at: [1, 3] },
  { kind: 'manger', at: [4, 3] },
  { kind: 'saddle-rack', at: [7, 3] },
  // behind the gates, a stall with its bedding
  { kind: 'hay-heap', at: [10, 3] },
  { kind: 'hay-heap', at: [13, 3] },
  ...[10, 11, 12, 13, 14].map((tx) => ({ kind: 'stable-gate', at: [tx, 4] as [number, number] })),
  { kind: 'hay-heap', at: [1, 7] },
  { kind: 'keg-stand', at: [14, 6] },
  { kind: 'doormat', at: [7, 7] },
]);

const inn = room('Inn', 14, ['wall-green', 'wall-green-base', 'floor-carpet'], [
  { kind: 'picture', at: [6, 2] },
  { kind: 'wall-mirror', at: [9, 2] },
  { kind: 'window', at: [10, 2] },
  { kind: 'wall-shelf', at: [11, 2] },
  { kind: 'wall-lamp', at: [13, 2] },
  { kind: 'bunk-bed', at: [1, 3] },
  { kind: 'coat-stand', at: [3, 3] },
  { kind: 'piano', at: [4, 3] },
  { kind: 'piano-stool', at: [4, 4] },
  { kind: 'fireplace', at: [7, 3] },
  { kind: 'keg-stand', at: [13, 3] },
  { kind: 'bar-counter', at: [11, 5] },
  { kind: 'sofa-teal', at: [5, 6] },
  { kind: 'candle-table', at: [7, 6] },
  { kind: 'armchair-plum', at: [8, 6] },
  { kind: 'doormat', at: [10, 7] },
]);

const home = room('Kitchen and nursery', 14, ['wall-stripe', 'wall-stripe-base', 'floor-pine'], [
  { kind: 'window', at: [3, 2] },
  { kind: 'wall-clock', at: [6, 2] },
  { kind: 'wall-lamp', at: [7, 2] },
  { kind: 'picture-flowers', at: [12, 2] },
  { kind: 'kitchen-stove', at: [1, 3] },
  { kind: 'kitchen-sink', at: [3, 3] },
  { kind: 'plate-dresser', at: [4, 3] },
  { kind: 'toy-chest', at: [8, 3] },
  { kind: 'decorated-fir', at: [9, 3] },
  { kind: 'bed-rose', at: [11, 4] },
  { kind: 'candle-table', at: [12, 3] },
  { kind: 'bed-blue', at: [13, 4] },
  { kind: 'rug-teal', at: [2, 7] },
  { kind: 'chair', at: [3, 5] },
  { kind: 'table', at: [3, 6] },
  { kind: 'rug-round-plum', at: [10, 7] },
  { kind: 'rocking-chair', at: [7, 6] },
  { kind: 'cradle', at: [9, 6] },
  { kind: 'armchair-rose', at: [14, 7] },
  { kind: 'doormat', at: [6, 7] },
]);

const market = room('Market hall', 13, ['wall-plaster', 'wall-tile-base', 'floor-checker'], [
  { kind: 'menu-board', at: [2, 2] },
  { kind: 'window-wide', at: [5, 2] },
  { kind: 'wall-lamp', at: [9, 2] },
  { kind: 'flower-buckets', at: [7, 3] },
  { kind: 'cloth-rolls', at: [11, 3] },
  { kind: 'fish-counter', at: [2, 5] },
  { kind: 'shop-counter', at: [9, 5] },
  { kind: 'flower-buckets', at: [1, 6] },
  { kind: 'rug-rose', at: [6, 7] },
  { kind: 'doormat', at: [5, 7] },
]);

const boards: Board[] = [
  // the doctor at her desk, a patient between the beds, a visitor waiting
  { name: 'surgery', town: surgery, actors: [seated('noor', [7, 4], [8, 0]), { character: 'otto', at: [2, 4] }, { character: 'mira', at: [9, 6], dir: 'left' }] },
  // the smith at the anvil, his mate behind the workbench, a child watching
  { name: 'smithy', town: smithy, actors: [{ character: 'idris', at: [3, 5], dir: 'right' }, { character: 'raj', at: [9, 4] }, { character: 'kofi', at: [6, 6], dir: 'left' }] },
  { name: 'barn', town: barn, actors: [{ character: 'otto', at: [5, 4], dir: 'up' }, { character: 'lin', at: [8, 5] }, { character: 'emil', at: [12, 5], dir: 'up' }] },
  // the innkeeper behind the bar, someone at the piano, a guest on the sofa
  { name: 'inn', town: inn, actors: [{ character: 'tomas', at: [12, 4] }, seated('yuki', [4, 4], [8, -10], 'up'), seated('zara', [5, 6], [10, 0])] },
  // cooking at the range, rocking the cradle, a child by the tree
  { name: 'home', town: home, actors: [{ character: 'ana', at: [1, 4], dir: 'up' }, seated('pia', [7, 6], [8, 2], 'right'), { character: 'lin', at: [10, 5], dir: 'up' }] },
  // the fishmonger and a customer, the draper behind her counter
  { name: 'market', town: market, actors: [{ character: 'emil', at: [3, 4] }, { character: 'bo', at: [5, 6], dir: 'left' }, { character: 'mira', at: [10, 4] }] },
];

export default boards;
