import { sprite } from '../../core/sprite';

// A small glasshouse, three tiles wide: a pitched glass roof seen on its long slope, a
// glazed front on a stone plinth, a teal door on the middle tile, and pot plants behind
// the panes. Frames are painted cream; the roof glass is sky.2, the upright glass sky.1.
const glasshouseArt = `
  ....0000000000000000000000000000000000000000....
  ...0cccccccccccccccccccccccccccccccccccccccc0...
  ...0bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb0...
  ...0c999c9999999c999999cc999999c9999999c999b0...
  ...0cfffcfffffffcffffffccffffffcfffffffcfffb0...
  ...0cfffcfffffffcffffffccff5fffcfffffffcfffb0...
  ...0cfffcff5ffffcffffffccf5ffffcfffffffcfffb0...
  ..0cffffcf5fffffcffffffccffffffcfffffffcffffb0..
  ..0cffffcfffffffcffffffccffffffcfffffffcfff5b0..
  ..0cffffcfffffffcffffffccffffffcfffffffcffffb0..
  ..0cffffcfffffffcffffffccffffffcfffffffcffffb0..
  .0cccccccccccccccccccccccccccccccccccccccccccb0.
  .0c99999c9999999c999999cc999999c9999999c99999b0.
  .0cfffffcfffffffcffffffccffffffcfffffffcfffffb0.
  .0cfffffcfffffffcffffffccffffffcfff5fffcfffffb0.
  0cff5fffcfffffffcffffffccffffffcff5ffffcffffffb0
  0cffffffcfffffffcff5fffccffffffcfffffffcffffffb0
  0cffffffcfffffffcffffffccffffffcfffffffcffffffb0
  0cffffffcfffffffcffffffccffffffcfffffffcffffffb0
  0cffffffcfffffffcffffffccffffffcfffffffcffffffb0
  0cccccccccccccccccccccccccccccccccccccccccccccc0
  0bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb0
  0c888888c8888888cccccccccccccccc8888888c888888b0
  0c999999c9999999cc777777777776bc9999999c999999b0
  0c9ff999c9999999cc777777777776bc9ff9999c999999b0
  0c9f9999c99ff999cc778887788876bc9f99999c999999b0
  0c999999c9999999cc779f977f9976bc9999999c99ff99b0
  0c999999c9999999cc779f97799976bc9999999c999999b0
  0c999999c9999999cc779997799976bc9999999c999999b0
  0c999999c9999999cc779997799976bc9999999c999999b0
  0ccccccccccccccccc777777777776bcccccccccccccccb0
  0c888888c8888888cc779997799976bc8888888c888888b0
  0c999999c99hhg99cc779997799976bc9999999c999999b0
  0c999999c9hqhhg9cc779997799976bc99hhg99c999999b0
  0c9hhg99chhhhhhgcc779997799976bc9hyhhg9c999999b0
  0ch*hhg9chhhhqhgcc779997799976bchhhhhhgc99hhg9b0
  0chhhhg9chhhhhhgcc777777777q76bchhhhyhgc9h*hhgb0
  0chhh*g9chhhhhhgcc777777777q76bchhhhhhgc9hhhhgb0
  0cggggg9cgggggggcc776666666676bcgggggggc9ggg*gb0
  0cggggg9cgggggggcc776666666676bcgggggggc9gggggb0
  04444444444444444c776666666676b44444444444444440
  03333323332333333c776666666676b33323333333333330
  03333323333332333c776666666676b33323333332333330
  03333333333332333c777777777776b33333332332333330
  02222222222222222c666666666666b22222222222222220
  .0000000000000000000000000000000000000000000000.
`;

export const glasshouse = sprite(glasshouseArt, { anchor: [0, 46] });

// The emissive layer repaints only the glass: the upright panes in pale lamplight, the
// roof a tone deeper. Frames, the door and the plants stay dark against the glow.
const ROOF_ROWS = 20;
export const glasshouseGlow = sprite(
  glasshouseArt
    .trim()
    .split('\n')
    .map((row, y) => (y < ROOF_ROWS ? row.replace(/[^f59\s]/g, '.').replace(/[f59]/g, 'q') : row.replace(/[^9f8\s]/g, '.').replace(/[9f]/g, 'r').replace(/8/g, 'q')))
    .join('\n'),
  { anchor: [0, 46] },
);
