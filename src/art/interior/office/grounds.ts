// The grounds of an office and a works: three floors and three wall looks.
//
//   floor-carpet-slate   a pale blue-grey office carpet with a few light flecks
//   floor-carpet-sky     a pale blue carpet, for a meeting room or a studio
//   floor-vinyl          a near-white workshop floor with a few chips of colour
//   wall-office          white plaster over a band of teal        (+ wall-office-base)
//   wall-skyline         tall windows on the sky, floor to sill   (+ wall-skyline-base)
//   wall-sheet           pale blue sheet metal over a hazard band (+ wall-sheet-base)
//
// They follow ../grounds.ts: priority 21, floors walkable, walls solid, and the wooden cap
// of the room as their fringe on the ink. Any upper row goes with any base row.
import { sprite, type Sprite } from '../../../core/sprite';
import { TILE, type TerrainDef } from '../../../core/types';
import { interiorTerrain as builtIn } from '../grounds';

type Paint = (x: number, y: number) => string;
/** A mark: one pixel as [x, y, letter], laid over a base. */
type Mark = [x: number, y: number, ch: string];

/** A tile from a function of the pixel position, returning a slot letter. */
function tile(paint: Paint): Sprite {
  const lines: string[] = [];
  for (let y = 0; y < TILE; y++) {
    let row = '';
    for (let x = 0; x < TILE; x++) row += paint(x, y);
    lines.push(row);
  }
  return sprite(lines.join('\n'));
}
const marked = (base: Paint, marks: Mark[]): Paint => (x, y) => marks.find((m) => m[0] === x && m[1] === y)?.[2] ?? base(x, y);
/** A fleck of pile: two pixels side by side. */
const fleck = (x: number, y: number, ch: string): Mark[] => [[x, y, ch], [x + 1, y, ch]];

// --- floors -----------------------------------------------------------------------------

// A fitted carpet: flat pile with nought, one or two flecks a tile, each on a row and a
// column of its own, so a whole floor of it stays quiet under desks and people.
const carpet = (pile: string, light: string, dark: string): Sprite[] => {
  const base: Paint = () => pile;
  return [
    tile(marked(base, fleck(3, 4, light))),
    tile(base),
    tile(marked(base, fleck(10, 2, light))),
    tile(base),
    tile(marked(base, fleck(1, 14, dark))),
    tile(marked(base, [...fleck(7, 7, light), ...fleck(13, 12, light)])),
  ];
};

// Vinyl: near-white, with a chip here and there (sand, pale blue, grey): none, one or two
// to a tile, about one on average.
const vinyl: Paint = () => 'c';
const vinylFloor = [
  tile(marked(vinyl, [[4, 3, 'b']])),
  tile(vinyl),
  tile(marked(vinyl, [[11, 10, 'f']])),
  tile(vinyl),
  tile(marked(vinyl, [[6, 14, 'b'], [13, 5, 'b']])),
  tile(marked(vinyl, [[9, 8, '4']])),
];

// --- walls ------------------------------------------------------------------------------

/** An upper wall tile: `face` below a 2-row band of `shade` under the cap. */
const upper = (shade: string, face: Paint): Sprite => tile((x, y) => (y < 2 ? shade : face(x, y)));
/** A base wall tile: `face`, then the rows of `foot` down to the floor. */
const footed = (face: Paint, foot: Paint, rows: number): Sprite => tile((x, y) => (y < TILE - rows ? face(x, y) : foot(x, y - (TILE - rows))));

// Office plaster: plain cream.2. The base row carries a band of teal at dado height and a
// pale grey skirting that meets the floor on a dark line.
const plaster: Paint = () => 'c';
const band = ['7', '7', '7', '7', '6', 'c', '4', '4', '3', '2'];
const officeBase = footed(plaster, (_, y) => band[y]!, band.length);

// The window wall of a tower, seen from inside: glass from under the cap down to a sill,
// one mullion a tile, and beyond it the sky, a cloud and the pale tops of far buildings.
// The glass is sky.1 with a sky.0 shadow along its top; the frame is pale steel.
const mullion = (x: number) => (x === 0 ? '4' : x === 1 ? '3' : null);
const glass = (marks: Mark[]): Paint => marked((x, y) => mullion(x) ?? (y === 2 ? '4' : y < 5 ? '8' : '9'), marks);
/** A glint: a short slanted streak of sky.2, falling to the left. */
const glint = (x: number, y: number, len: number): Mark[] => Array.from({ length: len }, (_, i) => [x - i, y + i, 'f'] as Mark);
/** A small cloud: a white puff 5 or 6 wide on a pale blue base. */
const cloud = (x: number, y: number): Mark[] => [[x + 1, y, '5'], [x + 2, y, '5'], [x + 3, y, '5'], ...[0, 1, 2, 3, 4, 5].map((i) => [x + i, y + 1, i < 4 ? '5' : 'f'] as Mark)];
const skyLooks = [glass(glint(8, 7, 4)), glass(cloud(6, 9)), glass([...glint(12, 6, 3), ...glint(13, 9, 3)]), glass([]), glass(cloud(4, 6))];
/** The far skyline: flat pale blocks standing on the sill, their tops at different heights. */
const far = (...blocks: [x: number, w: number, h: number][]): Paint => (x, y) => {
  const m = mullion(x);
  if (m) return m;
  return blocks.some(([bx, w, h]) => x >= bx && x < bx + w && y >= 9 - h) ? 'f' : '9';
};
const sill = ['5', '4', '4', '4', '4', '3', '2'];
const skyBaseLooks = [far([3, 5, 4], [9, 4, 2]), far([10, 5, 6]), far([2, 4, 2], [7, 6, 5]), far(), far([5, 7, 3])];

const skyUpper: Paint[] = skyLooks.map((f) => (x, y) => (y < 2 ? '3' : f(x, y)));
const skyBase: Paint[] = skyBaseLooks.map((f) => (x, y) => (y < TILE - sill.length ? f(x, y) : sill[y - (TILE - sill.length)]!));
/**
 * One tile of the window wall as text, 16 wide and 32 tall: look `i` of the upper row
 * over look `j` of the base row. `tower-window` is built from these, so it lies flush on the wall.
 */
export function skylineRows(i: number, j: number): string[] {
  const rows = (paint: Paint) => Array.from({ length: TILE }, (_, y) => Array.from({ length: TILE }, (_, x) => paint(x, y)).join(''));
  return [...rows(skyUpper[i % skyUpper.length]!), ...rows(skyBase[j % skyBase.length]!)];
}

// Sheet metal painted pale blue, with an upright seam every 8 pixels a tone darker. The
// base row ends in a band of yellow and dark stripes on a slant, over a grey kick plate.
const sheet: Paint = (x) => (x % 8 === 7 ? '9' : 'f');
const kick: Paint = (x, y) => (y < 4 ? ((x + y) % 8 < 4 ? 'q' : '1') : y === 4 ? '3' : y === 5 ? '3' : '2');

/** A floor or a wall of a room: the same priority and cap as the built-in ones. */
function room(id: string, variants: Sprite[], solid: boolean): TerrainDef {
  const { priority, fringe } = builtIn['floor-wood']!;
  return { id, variants, solid, priority, fringe };
}
const thrice = (s: Sprite) => [s, s, s];

/** The grounds of the office pack, by id. */
export const officeGrounds: Record<string, TerrainDef> = {
  'floor-carpet-slate': room('floor-carpet-slate', carpet('4', '5', '3'), false),
  'floor-carpet-sky': room('floor-carpet-sky', carpet('f', '5', '5'), false),
  'floor-vinyl': room('floor-vinyl', vinylFloor, false),
  'wall-office': room('wall-office', thrice(upper('b', plaster)), true),
  'wall-office-base': room('wall-office-base', thrice(officeBase), true),
  'wall-skyline': room('wall-skyline', skyUpper.map(tile), true),
  'wall-skyline-base': room('wall-skyline-base', skyBase.map(tile), true),
  'wall-sheet': room('wall-sheet', thrice(upper('9', sheet)), true),
  'wall-sheet-base': room('wall-sheet-base', thrice(footed(sheet, kick, 7)), true),
};
