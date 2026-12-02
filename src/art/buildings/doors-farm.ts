/**
 * Farm doors, as text grids in the door alphabet of doors.ts (drawn in the red ramp and
 * repainted): a big barn door and a stable's half door.
 */

/** A barn door is two tiles wide and this tall: four rows taller than a house door. */
export const BARN_H = 28;

/**
 * The barn door: two board leaves in one frame, 32 wide, each crossed by a pale brace from
 * corner to corner inside a pale border. The braces stay pale under any paint.
 */
export function barnDoor(): string {
  const rows: string[] = ['..' + 'u'.repeat(28) + '..', '.' + 'u'.repeat(30) + '.'];
  for (let y = 2; y < BARN_H - 1; y++) {
    let row = 'u';
    for (const _leaf of [0, 1]) {
      for (let i = 0; i < 14; i++) {
        const border = i === 0 || i === 13 || y === 2 || y === BARN_H - 2;
        // the brace runs 12 columns in 22 rows, two pixels thick
        const t = ((y - 3) * 11) / 21;
        const brace = Math.abs(i - 1 - t) < 1.1 || Math.abs(i - 1 - (11 - t)) < 1.1;
        const shaded = i === 13 || y === BARN_H - 2;
        row += border ? (shaded ? 'b' : 'c') : brace ? 'c' : (i - 1) % 4 === 3 ? 'x' : y === 3 ? 'x' : 'y';
      }
      row += _leaf === 0 ? 'uu' : 'u';
    }
    rows.push(row);
  }
  rows.push('4'.repeat(32));
  return rows.join('\n');
}

/** The stable's half door: the top leaf stands open on the dark inside, the bottom one is shut. */
export const STABLE = `
  ..uuuuuuuuuuuu..
  .uu1111111111uu.
  uu111111111111uu
  u11111111111111u
  u11111111111111u
  u11111111111111u
  u11111111111111u
  u11111111111111u
  u11111111111111u
  u11111111111111u
  u11111111111111u
  uzzzzzzzzzzzzzzu
  uzyyyyxyyyxyyyxu
  uzzzzzzzzzzzzyxu
  uzyyyyyyyyyyyyxu
  uzxxxxxxxxxxxyxu
  uzyyyyxyyyxyyyxu
  uzyyyyxyyyxqqyxu
  uzyyyyxyyyxqpyxu
  uzyyyyxyyyxyyyxu
  uzzzzzzzzzzzzyxu
  uzyyyyyyyyyyyyxu
  uxxxxxxxxxxxxxxu
  4444444444444444
`;
