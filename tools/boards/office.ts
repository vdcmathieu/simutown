/**
 * The boards of the office pack: every room of src/towns/office-rooms.ts with two to five
 * townsfolk at work in it, at noon and at nine in the evening. Each room with chairs seats
 * someone on one, where `actor.sitOn` would put them: on the seat of a chair, never of a
 * desk. The tower stands someone behind a partition, and the lobby, the break room and the
 * workshop stand someone at a counter or a machine.
 */
import { breakRoom, ironYardRooms, managerOffice, meetingRoom, receptionLobby, serverRoom, towerPlazaRooms } from '../../src/towns/office-rooms';
import type { Board } from '../pack';

type Actor = NonNullable<Board['actors']>[number];
/** Someone seated: on the seat `[x, y]` (pixels from the anchor) of a prop at tile `[tx, ty]`. */
const seated = (character: string, [tx, ty]: [number, number], [x, y]: [number, number], dir: Actor['dir'] = 'down'): Actor => ({
  character,
  at: [tx + (x - 8) / 16, ty + (y + 4) / 16],
  dir,
  pose: 'sit',
});
/** On a swivel chair that faces us, behind a desk or a table. */
const atDesk = (character: string, tile: [number, number]): Actor => seated(character, tile, [8, 0]);
/** On a swivel chair seen from behind, in a cubicle or on the near side of a table. */
const fromBehind = (character: string, tile: [number, number]): Actor => seated(character, tile, [8, -5], 'up');
const stand = (character: string, at: [number, number], dir: Actor['dir'] = 'down'): Actor => ({ character, at, dir });

const hours = [12, 21];
const boards: Board[] = [
  // two at the bench desks, one in a cubicle, one behind the partition, one at the printer, one by the windows
  { name: 'tower', town: towerPlazaRooms.tower!, hours, actors: [atDesk('mira', [2, 4]), atDesk('raj', [4, 4]), fromBehind('yuki', [9, 5]), stand('noor', [10, 6]), stand('tomas', [14, 4], 'up'), stand('ana', [8, 3])] },
  // one in a cubicle, two at the bench desks, one in the aisle, one at the printer, three in the meeting corner
  { name: 'office-block', town: towerPlazaRooms['office-block']!, hours, actors: [fromBehind('emil', [3, 4]), atDesk('pia', [2, 6]), atDesk('raj', [5, 6]), stand('zara', [7, 5], 'left'), stand('bo', [8, 4], 'left'), atDesk('idris', [11, 4]), fromBehind('ana', [12, 6]), stand('otto', [14, 4], 'left')] },
  { name: 'studio', town: towerPlazaRooms.studio!, hours, actors: [atDesk('pia', [2, 4]), stand('tomas', [3, 3]), seated('yuki', [8, 6], [10, 0])] },
  // the operator behind the control desk, one behind the belt, one at the press
  { name: 'factory', town: ironYardRooms.factory!, hours, actors: [stand('idris', [1, 5]), stand('bo', [7, 4]), stand('otto', [4, 4], 'up'), stand('raj', [12, 5], 'left')] },
  { name: 'gatehouse', town: ironYardRooms.gatehouse!, hours, actors: [atDesk('emil', [3, 4]), stand('kofi', [4, 6], 'up'), seated('ana', [6, 5], [24, 0])] },
  { name: 'meeting', town: meetingRoom, hours, actors: [atDesk('mira', [5, 4]), atDesk('raj', [7, 4]), fromBehind('zara', [6, 6]), fromBehind('otto', [8, 6]), stand('noor', [9, 3])] },
  // the receptionist behind her desk, a visitor in front of it, one waiting, one at the lift
  { name: 'lobby', town: receptionLobby, hours, actors: [stand('mira', [6, 4]), stand('tomas', [6, 6], 'up'), seated('zara', [1, 3], [24, 0]), stand('raj', [11, 3], 'up')] },
  { name: 'break', town: breakRoom, hours, actors: [stand('bo', [5, 4], 'up'), seated('yuki', [2, 5], [8, 2]), seated('pia', [9, 5], [8, 2]), stand('otto', [10, 4], 'left')] },
  { name: 'server', town: serverRoom, hours, actors: [stand('idris', [3, 4], 'up'), atDesk('noor', [7, 4])] },
  { name: 'manager', town: managerOffice, hours, actors: [atDesk('zara', [5, 4]), fromBehind('emil', [4, 6]), stand('tomas', [8, 5], 'left')] },
];

export default boards;
