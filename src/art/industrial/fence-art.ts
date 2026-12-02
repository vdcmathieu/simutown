/**
 * The chain-link fence of the yard, waist-high like the wooden fence and joined the same
 * way: `h-left`, any number of `h`, then `h-right`; `v` pieces under a `v-top` or under any
 * horizontal piece. The mesh is a pale panel with a lattice of wire, between two iron rails.
 * Also the sliding gate, three tiles wide, and the barrier arm beside the gatehouse.
 */

/** One row of mesh `n` pixels long: a lattice of wire in diamonds 6 pixels across, starting `phase` pixels in. */
function mesh(row: number, n: number, phase = 0): string {
  const pattern = ['244444', '424442', '442424', '444244', '442424', '424442'][row % 6]!;
  return Array.from({ length: n }, (_, i) => pattern[(i + phase) % 6]).join('');
}

const BLANK = '.'.repeat(16);
const POST = '0320';

/** A fence piece: mesh on the chosen sides of a post in the middle of the tile. */
function fenceH(left: boolean, right: boolean): string {
  const side = (on: boolean, s: string): string => (on ? s : '.'.repeat(s.length));
  const rows = [BLANK, BLANK, BLANK, '.......00.......'];
  rows.push(side(left, '000000') + POST + side(right, '000000'));
  rows.push(side(left, '333333') + POST + side(right, '333333'));
  for (let r = 0; r < 6; r++) rows.push(side(left, mesh(r, 6)) + POST + side(right, mesh(r, 6)));
  rows.push(side(left, '222222') + POST + side(right, '222222'));
  rows.push(side(left, '000000') + POST + side(right, '000000'));
  rows.push('......0310......', '......0000......');
  return rows.join('\n');
}

/** The middle of an east-west run, 16 x 16. */
export const chainFenceHArt = fenceH(true, true);
/** The west end of a run: it starts on a post. */
export const chainFenceHLeftArt = fenceH(false, true);
/** The east end of a run. */
export const chainFenceHRightArt = fenceH(true, false);

const UP = `......${POST}......`;
/** A north-south piece, 16 x 16: the post line, seen end-on, running up into the piece above. */
export const chainFenceVArt = [UP, UP, UP, UP, '......0000......', ...Array.from({ length: 9 }, () => UP), '......0310......', '......0000......'].join('\n');
/** The north end of a north-south run, 16 x 12. */
export const chainFenceVTopArt = ['.......00.......', ...Array.from({ length: 9 }, () => UP), '......0310......', '......0000......'].join('\n');

/** The sliding gate, 48 x 16: two panels of mesh in a yellow frame, on small wheels. */
export const yardGateArt = [
  '.'.repeat(48),
  '.'.repeat(48),
  `.${'0'.repeat(46)}.`,
  `0${'r'.repeat(46)}0`,
  `0${'q'.repeat(46)}0`,
  ...Array.from({ length: 6 }, (_, r) => `0qq${mesh(r, 20)}qq${mesh(r, 20, 2)}qp0`),
  `0${'p'.repeat(46)}0`,
  `.${'0'.repeat(46)}.`,
  `....0220${'.'.repeat(32)}0220....`,
  `....0000${'.'.repeat(32)}0000....`,
].join('\n');

/** One row of the barrier's arm, 42 pixels: red and white in blocks of 6. */
function arm(red: string, white: string): string {
  return Array.from({ length: 42 }, (_, i) => (Math.floor(i / 6) % 2 === 0 ? red : white)).join('');
}

const CABINET = `.0${'q'.repeat(8)}pp0`;
/** The barrier arm, 48 x 22: a yellow cabinet, a red and white arm lowered across the road, a rest post. */
export const barrierArmArt = [
  '.'.repeat(48),
  `..${'0'.repeat(10)}${'.'.repeat(36)}`,
  `.0${'r'.repeat(10)}0${'.'.repeat(35)}`,
  CABINET + '.'.repeat(35),
  CABINET + '.'.repeat(35),
  `.0qq${'0'.repeat(44)}`,
  `.0qq0${arm('z', '5')}0`,
  `.0qq0${arm('y', '5')}0`,
  `.0qq0${arm('y', '5')}0`,
  `.0qq0${arm('x', '4')}0`,
  `.0qq${'0'.repeat(44)}`,
  ...Array.from({ length: 9 }, () => `${CABINET}${'.'.repeat(27)}0320....`),
  `.0${'p'.repeat(10)}0${'.'.repeat(27)}0310....`,
  `..${'0'.repeat(10)}${'.'.repeat(28)}0000....`,
].join('\n');
