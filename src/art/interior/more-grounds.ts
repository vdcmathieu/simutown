// More grounds for rooms: three floors and three wall looks.
//
//   floor-tile     white tiles with a pale blue one here and there, for a surgery or a bathroom
//   floor-straw    trodden earth strewn with straw, for a barn or a stable
//   floor-carpet   a warm golden carpet with a sparse woven motif, for an inn or a parlour
//   wall-log       round logs laid on their side          (+ wall-log-base)
//   wall-tile      white glazed tiles over a blue frieze  (+ wall-tile-base)
//   wall-green     cream paper with a pale green trellis  (+ wall-green-base)
//
// They follow grounds.ts: priority 21, not solid for floors, solid for walls, and the
// wooden cap of the room as their fringe on the ink. Any upper row goes with any base row.
import { sprite, type Sprite } from '../../core/sprite';
import { TILE, type TerrainDef } from '../../core/types';
import { interiorTerrain as builtIn } from './grounds';

/** A tile from a function of the pixel position, returning a slot letter. */
function tile(paint: (x: number, y: number) => string): Sprite {
  const lines: string[] = [];
  for (let y = 0; y < TILE; y++) {
    let row = '';
    for (let x = 0; x < TILE; x++) row += paint(x, y);
    lines.push(row);
  }
  return sprite(lines.join('\n'));
}

type Paint = (x: number, y: number) => string;
/** A mark: its pixels as [x, y, letter], laid over a base. */
type Mark = [x: number, y: number, ch: string];
const marked = (base: Paint, marks: Mark[]): Paint => (x, y) => marks.find((m) => m[0] === x && m[1] === y)?.[2] ?? base(x, y);

// --- floors -----------------------------------------------------------------------------

// White tiles of 8 pixels with the faintest joints (cream.1 on cream.2, on the right column
// and the bottom row of each tile), so the floor stays quiet under people. Two looks in four
// carry one pale blue tile, each at its own place, with a glint in its top-left corner:
// about one blue tile to every two tiles of floor.
const paved = (blue?: [tx: number, ty: number]): Paint => (x, y) => {
  if (x % 8 === 7 || y % 8 === 7) return 'b';
  if (!blue || x >> 3 !== blue[0] || y >> 3 !== blue[1]) return 'c';
  const [gx, gy] = [x % 8, y % 8];
  return (gx === 1 && (gy === 1 || gy === 2)) || (gx === 2 && gy === 1) ? '5' : 'f';
};
const tileFloor = [tile(paved()), tile(paved([1, 0])), tile(paved()), tile(paved([0, 1]))];

// Trodden earth strewn with straw: pale stalks 4 to 6 pixels long with one bright end,
// lying flat or leaning, one or two to a tile, on rows and columns of their own in each
// variant. Pale on purpose: a barn floor is covered in them, and people must stay the
// brightest things on it.
const earth: Paint = () => 'a';
const stalk = (x: number, y: number, len: number, lean: -1 | 0 | 1): Mark[] =>
  Array.from({ length: len }, (_, i) => [x + i, y + (lean === 0 ? 0 : lean * (i >> 1)), i === len - 1 ? 'q' : 'r'] as Mark);
const strawFloor = [
  tile(marked(earth, [...stalk(1, 3, 6, 0), ...stalk(9, 12, 5, -1)])),
  tile(marked(earth, [...stalk(6, 6, 5, 1), [13, 2, 'w'], [14, 2, 'w']])),
  tile(marked(earth, [...stalk(9, 2, 5, 0), ...stalk(2, 9, 5, 1)])),
  tile(marked(earth, [...stalk(4, 11, 6, -1)])),
  tile(marked(earth, [...stalk(10, 14, 4, 0), ...stalk(3, 5, 5, -1)])),
  tile(marked(earth, [[5, 8, 'w'], [11, 4, 'b']])),
];

// A fitted carpet the colour of straw gold (ochre.3), light and quiet like every floor,
// with a small woven motif: a diamond of ochre.2, 3 pixels across. One to a tile on
// average (none, one, one, two), each on rows and columns of its own.
const pile: Paint = () => 'r';
const motif = (x: number, y: number): Mark[] => [[x, y, 'q'], [x - 1, y, 'q'], [x + 1, y, 'q'], [x, y - 1, 'q'], [x, y + 1, 'q']];
const carpetFloor = [tile(pile), tile(marked(pile, motif(4, 5))), tile(marked(pile, motif(11, 9))), tile(marked(pile, [...motif(7, 2), ...motif(13, 13)]))];

// --- walls ------------------------------------------------------------------------------

/** An upper wall tile: `face` below a 2-row band of `shade` under the cap. */
const upper = (shade: string, face: Paint): Sprite => tile((x, y) => (y < 2 ? shade : face(x, y)));
/** A base wall tile: `face` above a skirting, one letter per row from row 16 - n. */
const skirted = (face: Paint, skirting: string[]): Sprite => tile((x, y) => (y < TILE - skirting.length ? face(x, y) : skirting[y - (TILE - skirting.length)]!));

// Logs 8 pixels thick, laid on their side: wood.2 with a wood.1 underside 2 rows deep, so
// each one reads as round, and a short crack here and there, at its own place in each variant.
const logs = (...cracks: [x: number, y: number, len: number][]): Paint => (x, y) => {
  if (y % 8 >= 6) return 'v';
  return cracks.some(([cx, cy, len]) => y === cy && x >= cx && x < cx + len) ? 'v' : 'w';
};
const logLooks = [logs([3, 4, 4]), logs(), logs([9, 11, 5]), logs([11, 3, 3], [2, 12, 3])];
const logBaseLooks = [logs([5, 3, 4]), logs(), logs([10, 2, 3])];

// White glazed tiles of 8 pixels with the faintest joints (cream.1 on cream.2), and here
// and there one pale blue tile, at its own place in each variant. The base row carries a
// frieze of blue tiles and a blue tiled skirting.
const glazed = (...blue: [tx: number, ty: number][]): Paint => (x, y) => {
  if (x % 8 === 7 || y % 8 === 7) return 'b';
  return blue.some(([tx, ty]) => x >> 3 === tx && y >> 3 === ty) ? 'f' : 'c';
};
const tileLooks = [glazed([0, 1]), glazed(), glazed([1, 0]), glazed(), glazed([1, 1])];
const frieze = (face: Paint): Paint => (x, y) => (y === 2 || y === 3 ? (x % 8 < 4 ? '9' : 'f') : y === 1 || y === 4 ? '4' : y > 4 ? face(x, y + 2) : face(x, y));
const tileBaseLooks = [frieze(glazed()), frieze(glazed()), frieze(glazed())];

// Cream paper with a trellis of the palest green, tone on tone: 1-pixel diagonals that
// cross once a tile, so the lattice runs on from tile to tile and stays quiet behind what
// hangs on the wall. Each look grows two leaves on the lattice (2 x 2, the same green), on
// a loose diagonal at its own offset. The dado under it is panelled wood, with the paper
// showing above.
const lattice: Paint = (x, y) => ((x + y) % 16 === 0 || (x - y + 16) % 16 === 0 ? 'j' : 'c');
const trellis = (...leaves: [x: number, y: number][]): Paint => (x, y) =>
  leaves.some(([lx, ly]) => (x === lx || x === lx + 1) && (y === ly || y === ly + 1)) ? 'j' : lattice(x, y);
const greenLooks = [trellis([3, 4], [11, 12]), trellis([12, 5], [5, 10]), trellis([6, 6], [13, 13]), trellis([2, 13], [10, 7])];
const dado: Paint = (x, y) => (y < 3 ? lattice(x, y) : y === 3 ? 'w' : y < 6 || y === 14 ? 'v' : y === 15 ? 'u' : x % 4 === 3 ? 'v' : 'w');

/** A floor or a wall of a room: the same priority and cap as the built-in ones. */
function room(id: string, variants: Sprite[], solid: boolean): TerrainDef {
  const { priority, fringe } = builtIn['floor-wood']!;
  return { id, variants, solid, priority, fringe };
}

/** The new grounds, by id. */
export const moreTerrain: Record<string, TerrainDef> = {
  'floor-tile': room('floor-tile', tileFloor, false),
  'floor-straw': room('floor-straw', strawFloor, false),
  'floor-carpet': room('floor-carpet', carpetFloor, false),
  'wall-log': room('wall-log', logLooks.map((f) => upper('v', f)), true),
  'wall-log-base': room('wall-log-base', logBaseLooks.map((f) => skirted(f, ['u'])), true),
  'wall-tile': room('wall-tile', tileLooks.map((f) => upper('4', f)), true),
  'wall-tile-base': room('wall-tile-base', tileBaseLooks.map((f) => skirted(f, ['4', '9', '9', '9', '8'])), true),
  'wall-green': room('wall-green', greenLooks.map((f) => upper('b', f)), true),
  'wall-green-base': room('wall-green-base', [0, 1, 2].map(() => tile(dado)), true),
};
