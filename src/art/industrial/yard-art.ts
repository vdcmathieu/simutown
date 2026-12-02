/**
 * Goods in the yard, as text grids: a shipping container three tiles long (drawn red and
 * repainted), a pallet of boxes, an oil drum, a traffic cone, a hazard barrier and the
 * hazard stripes painted along a dock edge.
 */

const line = (ch: string, n: number): string => ch.repeat(n);
// a corrugated side: a lit corner post, ten ribs, a shaded end
const side = `0zy${line('yyyx', 10)}yyxx0`;
// the same row with a white plate on it (a plate, never lettering)
const plated = `${side.slice(0, 31)}55555554${side.slice(39)}`;

/** A shipping container, 48 x 26: three rows of lid, then the ribbed side. */
export const containerArt = [
  `.${line('0', 46)}.`,
  ...Array.from({ length: 3 }, () => `0${line('z', 44)}yy0`),
  `0${line('x', 46)}0`,
  ...Array.from({ length: 19 }, (_, i) => (i >= 4 && i <= 7 ? plated : side)),
  `0${line('x', 46)}0`,
  `.${line('0', 46)}.`,
].join('\n');

/** Three cardboard boxes on a pallet, 16 x 21. */
export const palletBoxesArt = `
  ................
  ....00000000....
  ...0bbbbbbbb0...
  ...0bbbbbbbb0...
  ...0aaa55aaw0...
  ...0aaa55aaw0...
  ...0aaaaaaaw0...
  ...0aaaaaaaw0...
  .00000000000000.
  0bbbbbb0bbbbbbb0
  0bbbbbb0bbbbbbb0
  0aa55aw0aaa55aw0
  0aa55aw0aaa55aw0
  0aaaaaw0aaaaaaw0
  0aaaaaw0aaaaaaw0
  0wwwwww0wwwwwww0
  0000000000000000
  0wwwwwwwwwwwwwv0
  0u0000uuuu0000u0
  0000000000000000
`;

/** An oil drum, 16 x 18: the lid with its bung, two rolled hoops. Red; repaint the brick ramp. */
export const oilDrumArt = `
  ................
  ....00000000....
  ...0zzzzzzzz0...
  ..0zzzz11zzzz0..
  ..0zzzzzzzzzz0..
  ..0xzzzzzzzzx0..
  ..0yxxxxxxxxx0..
  ..0zyyyyyyyxx0..
  ..0zyyyyyyyxx0..
  ..0xxxxxxxxxx0..
  ..0zyyyyyyyxx0..
  ..0zyyyyyyyxx0..
  ..0zyyyyyyyxx0..
  ..0xxxxxxxxxx0..
  ..0zyyyyyyyxx0..
  ..0zyyyyyyyxx0..
  ...0yyyyyyyx0...
  ....00000000....
`;

/** A traffic cone, 16 x 16: orange with two white bands on a square foot. */
export const coneArt = `
  ................
  ................
  ................
  ................
  .......00.......
  ......0qp0......
  ......0qp0......
  .....0qppo0.....
  .....055540.....
  ....0qpppoo0....
  ....0qpppoo0....
  ....05555540....
  ...0qpppppoo0...
  ..000000000000..
  ..0qpppppppoo0..
  ..000000000000..
`;

/** A hazard barrier two tiles wide, 32 x 16: a striped board on two iron feet. */
export const barrierArt = `
  ................................
  ................................
  ................................
  ................................
  .000000000000000000000000000000.
  0rrr2222rrrr2222rrrr2222rrrr2220
  0qq1111qqqq1111qqqq1111qqqq11110
  0q1111qqqq1111qqqq1111qqqq1111q0
  01111qqqq1111qqqq1111qqqq1111qq0
  0111pppp1111pppp1111pppp1111ppp0
  .000000000000000000000000000000.
  ...0320..................0320...
  ...0320..................0320...
  ..003200................003200..
  ..033220................033220..
  ..000000................000000..
`;

/** Hazard stripes painted on the ground along the top of a tile, 16 x 16. They join from tile to tile. */
export const hazardStripesArt = `
  qqqq1111qqqq1111
  qqq1111qqqq1111q
  qq1111qqqq1111qq
  q1111qqqq1111qqq
${'  ................\n'.repeat(12)}`;
