/**
 * The rooms of the offices and the works: the inside of the buildings of Tower Plaza and
 * of Iron Yard, and five more rooms a scene can use on their own.
 *
 * Each room is built like the rooms of Willow Square: a back wall two rows high and five
 * rows of floor, at most 14 tiles wide, inside a border of ink, with a `door` place on the
 * bottom floor row under a doormat. Tall furniture stands against the back wall, so nobody
 * at a named place is hidden.
 *
 * People sit on the chairs, never on a desk or a table, and every chair has a free tile
 * beside it that can be reached from the door. A work chair is `seat-1`, `seat-2`, ...
 * (`seat` when the room has one desk): behind its desk, facing us, or in front of its
 * cubicle, seen from behind (`actor.sitOn('tower:seat-1')`). The chairs round a meeting
 * table are `meeting-1` to `meeting-4` on the far side, facing us, and `meeting-5` to
 * `meeting-8` on the near side, each from left to right. Visitors' chairs are
 * `visitor-1`, `visitor-2`; a row of two waiting chairs is a `bench` with a `left` and a
 * `right` seat; stools are `stool-1`, ... A desk, a counter or a machine has a `front`
 * place to stand at (`desk-1.front`), unless it stands on the bottom row; the reception
 * desk and the control desk have a `behind` as well.
 *
 * The art is the office pack, `src/art/interior/office/`.
 */
import type { Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

type Tile = [number, number];
/** What a room is made of: its wall look (upper row and base row) and its floor. */
type Finish = [wall: string, floor: string];

/** A room `width` tiles wide: ink, two rows of wall, five rows of floor (rows 3 to 7), ink. */
function room(name: string, width: number, [wall, floor]: Finish, door: number, props: PropSpec[], places: Record<string, Tile> = {}): Town {
  const row = (ch: string) => `#${ch.repeat(width)}#`;
  return defineTown({
    name,
    indoor: true,
    terrain: [row('#'), row('W'), row('B'), ...Array<string>(5).fill(row('.')), row('#')].join('\n'),
    legend: { '#': 'ink', W: wall, B: `${wall}-base`, '.': floor },
    props: [...props, { kind: 'doormat', at: [door, 7] }],
    places: { door: [door, 7], ...places },
  });
}

/** `kind` at each tile; with a prefix, ids `<prefix>-1`, `<prefix>-2`, ... in order, counting from `from`. */
const each = (kind: string, tiles: Tile[], prefix?: string, from = 1): PropSpec[] => tiles.map((at, i) => (prefix ? { kind, at, id: `${prefix}-${i + from}` } : { kind, at }));
/** A row of `kind` on row `y`, from tile `x0` to `x1`. */
const along = (kind: string, y: number, x0: number, x1: number): PropSpec[] => each(kind, Array.from({ length: x1 - x0 + 1 }, (_, i): Tile => [x0 + i, y]));

/** The open-plan floor of the tower: bench desks by the window wall, a cubicle corner behind a partition, the files and the printer. */
const tower = room('Open-plan floor', 14, ['wall-skyline', 'floor-carpet-slate'], 7, [
  // the window wall turns to the night view after dusk
  // in an irregular order, so no run of panes repeats: a b c b a c a
  ...each('tower-window', [[1, 2], [9, 2], [13, 2]]),
  ...each('tower-window-b', [[3, 2], [7, 2]]),
  ...each('tower-window-c', [[5, 2], [11, 2]]),
  { kind: 'floor-lamp', at: [1, 3] },
  { kind: 'filing-cabinet', at: [7, 3], id: 'files' },
  { kind: 'floor-lamp', at: [13, 3] },
  { kind: 'copier', at: [14, 3], id: 'printer' },
  // four chairs behind the bench desks: the row behind them is open at [6, 3], so each can be reached
  { kind: 'swivel-chair', at: [2, 4], id: 'seat-1' },
  { kind: 'swivel-chair-red', at: [3, 4], id: 'seat-2' },
  { kind: 'swivel-chair-red', at: [4, 4], id: 'seat-3' },
  { kind: 'swivel-chair', at: [5, 4], id: 'seat-4' },
  ...each('bench-desk', [[2, 5], [4, 5]], 'bench'),
  // the cubicle corner: two booths, two tiles deep, and a low partition between them and the door
  { kind: 'cubicle-desk', at: [9, 4], id: 'cubicle-1' },
  { kind: 'cubicle-desk-rose', at: [11, 4], id: 'cubicle-2' },
  { kind: 'swivel-chair-plum-back', at: [9, 5], id: 'seat-5' },
  { kind: 'swivel-chair-back', at: [11, 5], id: 'seat-6' },
  { kind: 'partition-h-left', at: [8, 7] },
  ...along('partition-h', 7, 9, 10),
  { kind: 'partition-h-right', at: [11, 7] },
  { kind: 'office-plant-yellow', at: [1, 7] },
  { kind: 'office-plant', at: [14, 7] },
], { 'bench-1.front': [2, 6], 'bench-2.front': [4, 6], windows: [8, 3], cubicles: [10, 6] });

/** The office block: three cubicles along the back wall, two bench desks across the aisle, and a meeting corner under the whiteboard. */
const officeBlock = room('Cubicle farm', 14, ['wall-office', 'floor-carpet-slate'], 8, [
  ...each('strip-light', [[2, 2], [5, 2], [13, 2]]),
  // the clock hangs over the printer, so the window beside them stays clear
  { kind: 'wall-clock', at: [7, 2] },
  { kind: 'window-blinds', at: [8, 2] },
  { kind: 'whiteboard', at: [11, 2] },
  // the cubicles, their chairs in front of them; row 5 is the aisle that reaches every chair
  { kind: 'cubicle-desk', at: [1, 3], id: 'desk-1' },
  { kind: 'cubicle-desk-rose', at: [3, 3], id: 'desk-2' },
  { kind: 'cubicle-desk', at: [5, 3], id: 'desk-3' },
  { kind: 'swivel-chair-back', at: [1, 4], id: 'seat-1' },
  { kind: 'swivel-chair-plum-back', at: [3, 4], id: 'seat-2' },
  { kind: 'swivel-chair-back', at: [5, 4], id: 'seat-3' },
  // the bench desks on the near side of the aisle, their sitters facing us
  ...each('swivel-chair-plum', [[2, 6], [3, 6]], 'seat', 4),
  ...each('swivel-chair', [[4, 6], [5, 6]], 'seat', 6),
  ...each('bench-desk', [[2, 7], [4, 7]], 'bench'),
  { kind: 'copier', at: [7, 3], id: 'printer' },
  { kind: 'flip-chart', at: [14, 3], id: 'chart' },
  // the meeting corner: the row behind the far chairs is open at [9, 3]
  ...each('swivel-chair-red', [[10, 4], [11, 4], [12, 4], [13, 4]], 'meeting'),
  { kind: 'meeting-table', at: [10, 5], id: 'table' },
  ...each('swivel-chair-red-back', [[10, 6], [11, 6], [12, 6], [13, 6]], 'meeting', 5),
  // the right-hand column stays free, from the flip chart down to the bottom row
  { kind: 'office-plant', at: [1, 7] },
], { aisle: [7, 5], whiteboard: [11, 3] });

/** The studio: two desks, a sofa on a rug, a whiteboard and a wall of notes. */
const studio = room('Studio', 10, ['wall-office', 'floor-carpet-sky'], 5, [
  { kind: 'whiteboard', at: [2, 2] },
  { kind: 'window-blinds', at: [5, 2] },
  { kind: 'notes-board', at: [8, 2] },
  { kind: 'office-plant-yellow', at: [1, 3] },
  { kind: 'flip-chart', at: [10, 3], id: 'chart' },
  { kind: 'floor-lamp', at: [7, 3] },
  { kind: 'swivel-chair-red', at: [2, 4], id: 'seat-1' },
  { kind: 'office-desk', at: [2, 5], id: 'desk-1' },
  { kind: 'desk-lamp', at: [3, 5] },
  { kind: 'swivel-chair-plum', at: [5, 4], id: 'seat-2' },
  { kind: 'office-desk', at: [5, 5], id: 'desk-2' },
  { kind: 'rug-round-teal', at: [8, 7] },
  { kind: 'sofa-teal', at: [8, 6], id: 'sofa' },
], { whiteboard: [3, 3] });

/** The towers and offices of Tower Plaza, keyed by the id of the building each is the inside of. */
export const towerPlazaRooms: Record<string, Town> = { tower, 'office-block': officeBlock, studio };

/** The workshop floor: the press, a conveyor, the control desk, lockers, racks and pallets. */
const factory = room('Workshop floor', 14, ['wall-sheet', 'floor-vinyl'], 7, [
  ...each('strip-light', [[1, 2], [5, 2], [12, 2]]),
  { kind: 'fire-extinguisher', at: [3, 2] },
  { kind: 'window', at: [7, 2] },
  { kind: 'window', at: [9, 2] },
  { kind: 'wall-clock', at: [10, 2] },
  { kind: 'lockers', at: [1, 3], id: 'lockers' },
  { kind: 'stamping-press', at: [4, 3], id: 'press' },
  { kind: 'storage-rack', at: [11, 3], id: 'rack' },
  { kind: 'storage-rack', at: [13, 3], id: 'rack-2' },
  { kind: 'conveyor-left', at: [5, 5] },
  ...along('conveyor', 5, 6, 9),
  { kind: 'conveyor-right', at: [10, 5] },
  { kind: 'control-desk', at: [1, 6], id: 'control' },
  { kind: 'pallet-stack', at: [12, 6], id: 'pallet' },
  { kind: 'pallet-stack', at: [10, 7] },
], { belt: [7, 4], 'belt-front': [8, 6] });

/** The gatehouse: one desk, a filing cabinet, two chairs to wait on. */
const gatehouse = room('Gatehouse', 8, ['wall-office', 'floor-vinyl'], 2, [
  { kind: 'strip-light', at: [1, 2] },
  { kind: 'window-blinds', at: [3, 2] },
  { kind: 'wall-clock', at: [6, 2] },
  { kind: 'fire-extinguisher', at: [7, 2] },
  { kind: 'filing-cabinet', at: [1, 3], id: 'files' },
  { kind: 'water-cooler', at: [8, 3], id: 'cooler' },
  { kind: 'swivel-chair', at: [3, 4], id: 'seat' },
  { kind: 'office-desk', at: [3, 5], id: 'desk' },
  { kind: 'waiting-chairs', at: [6, 5], id: 'bench' },
  { kind: 'office-plant', at: [8, 7] },
], { visitor: [4, 6] });

/** The works of Iron Yard, keyed by the id of the building each is the inside of. */
export const ironYardRooms: Record<string, Town> = { factory, gatehouse };

/** A meeting room: the long table under a projector screen, a wall screen, a flip chart. */
export const meetingRoom = room('Meeting room', 12, ['wall-office', 'floor-carpet-sky'], 3, [
  ...each('strip-light', [[4, 2], [8, 2]]),
  { kind: 'window-blinds', at: [2, 2] },
  { kind: 'projector-screen', at: [6, 2] },
  { kind: 'wall-screen', at: [10, 2] },
  { kind: 'office-plant', at: [1, 3] },
  { kind: 'flip-chart', at: [12, 3], id: 'chart' },
  ...each('swivel-chair', [[5, 4], [6, 4], [7, 4], [8, 4]], 'meeting'),
  { kind: 'meeting-table', at: [5, 5], id: 'table' },
  ...each('swivel-chair-back', [[5, 6], [6, 6], [7, 6], [8, 6]], 'meeting', 5),
  { kind: 'office-plant-yellow', at: [12, 7] },
], { presenter: [9, 3] });

/** A reception lobby: the desk, the lift, chairs to wait on along the wall. */
export const receptionLobby = room('Reception lobby', 14, ['wall-office', 'floor-vinyl'], 7, [
  ...each('strip-light', [[3, 2], [8, 2]]),
  { kind: 'picture', at: [2, 2] },
  { kind: 'wall-screen', at: [6, 2] },
  { kind: 'lift-doors', at: [11, 2], id: 'lift' },
  { kind: 'fire-extinguisher', at: [14, 2] },
  ...each('waiting-chairs', [[1, 3], [3, 3]], 'bench'),
  { kind: 'office-plant', at: [9, 3] },
  { kind: 'reception-desk', at: [5, 5], id: 'reception' },
  { kind: 'mail-trolley', at: [10, 6], id: 'trolley' },
  { kind: 'office-plant-yellow', at: [1, 7] },
  { kind: 'office-plant', at: [14, 7] },
], { waiting: [3, 4] });

/** A break room: the kitchenette, the coffee machine, a vending machine, two round tables. */
export const breakRoom = room('Break room', 11, ['wall-office', 'floor-vinyl'], 6, [
  ...each('strip-light', [[1, 2], [5, 2], [10, 2]]),
  { kind: 'wall-clock', at: [4, 2] },
  { kind: 'kitchenette', at: [1, 3], id: 'kitchen' },
  { kind: 'coffee-counter', at: [5, 3], id: 'coffee' },
  { kind: 'vending-machine', at: [8, 3], id: 'vending' },
  { kind: 'water-cooler', at: [11, 3], id: 'cooler' },
  ...each('break-stool', [[2, 5], [3, 5], [8, 5], [9, 5]], 'stool'),
  ...each('break-table', [[2, 6], [8, 6]], 'table'),
  { kind: 'office-plant', at: [11, 7] },
]);

/** A server room: racks along the back wall and a desk to watch them from. */
export const serverRoom = room('Server room', 9, ['wall-office', 'floor-vinyl'], 5, [
  { kind: 'strip-light', at: [2, 2] },
  { kind: 'fire-extinguisher', at: [6, 2] },
  { kind: 'wall-screen', at: [8, 2] },
  { kind: 'server-rack-double', at: [1, 3], id: 'racks' },
  { kind: 'server-rack-double', at: [3, 3], id: 'racks-2' },
  { kind: 'server-rack', at: [5, 3], id: 'rack' },
  { kind: 'swivel-chair', at: [7, 4], id: 'seat' },
  { kind: 'office-desk', at: [7, 5], id: 'desk' },
]);

/** A manager's office: the wide wooden desk, two chairs for visitors, prizes on the wall. */
export const managerOffice = room('Manager office', 10, ['wall-office', 'floor-carpet-sky'], 8, [
  { kind: 'trophy-shelf', at: [2, 2] },
  { kind: 'window-blinds', at: [5, 2] },
  { kind: 'picture-flowers', at: [8, 2] },
  { kind: 'office-plant', at: [1, 3] },
  { kind: 'binder-cupboard', at: [9, 3], id: 'binders' },
  { kind: 'floor-lamp', at: [8, 3] },
  { kind: 'swivel-chair-plum', at: [5, 4], id: 'seat' },
  { kind: 'manager-desk', at: [4, 5], id: 'desk' },
  { kind: 'desk-lamp', at: [4, 5] },
  ...each('swivel-chair-back', [[4, 6], [6, 6]], 'visitor'),
  { kind: 'armchair-teal', at: [1, 7], id: 'armchair' },
]);
