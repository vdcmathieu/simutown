import { sprite } from '../../core/sprite';

// A small glasshouse, three tiles wide and two deep: a pitched glass roof seen on its
// long slope, a glazed front on a stone plinth, a teal door on the middle tile, and pot
// plants behind the panes. Frames are painted cream; the roof glass is sky.2, the upright glass sky.1.
const glasshouseArt = `
  ....0000000000000000000000000000000000000000....
  ...0cccccccccccccccccccccccccccccccccccccccc0...
  ...0bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb0...
  ...0c999c9999999c999999cc999999c9999999c999b0...
  ...0cfffcfffffffcffffffccffffffcfffffffcfffb0...
  ...0cfffcfffffffcffffffccfff5ffcfffffffcfffb0...
  ...0cfffcff5ffffcffffffccff5fffcfffffffcfffb0...
  ...0cfffcf5fffffcffffffccffffffcfffffffcfffb0...
  ...0cfffc5ffffffcffffffccffffffcfffffffcfffb0...
  ..0cffffcfffffffcffffffccffffffcfffffffcfff5b0..
  ..0cffffcfffffffcffffffccffffffcfffffffcff5fb0..
  ..0cffffcfffffffcffffffccffffffcfffffffcffffb0..
  ..0cffffcfffffffcffffffccffffffcfffffffcffffb0..
  ..0cffffcfffffffcffffffccffffffcfffffffcffffb0..
  ..0cccccccccccccccccccccccccccccccccccccccccb0..
  .0c99999c9999999c999999cc999999c9999999c99999b0.
  .0cfffffcfffffffcffffffccffffffcfffffffcfffffb0.
  .0cfffffcfffffffcffffffccffffffcfffffffcfffffb0.
  .0cfffffcfffffffcffffffccffffffcfff5fffcfffffb0.
  .0cf5fffcfffffffcffffffccffffffcff5ffffcfffffb0.
  .0cfffffcfffffffcfff5ffccffffffcf5fffffcfffffb0.
  0cffffffcfffffffcff5fffccffffffcfffffffcffffffb0
  0cffffffcfffffffcffffffccffffffcfffffffcffffffb0
  0cffffffcfffffffcffffffccffffffcfffffffcffffffb0
  0cffffffcfffffffcffffffccffffffcfffffffcffffffb0
  0cffffffcfffffffcffffffccffffffcfffffffcffffffb0
  0cccccccccccccccccccccccccccccccccccccccccccccc0
  0bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb0
  0c888888c8888888c888888cc888888c8888888c888888b0
  0c999999c9999999c999999cc999999c9999999c999999b0
  0c9ff999c9999999c999999cc999999c9ff9999c999999b0
  0c9f9999c9999999c999999cc999999c9f99999c999999b0
  0c999999c99ff999cccccccccccccccc9999999c999999b0
  0c999999c99f9999cc777777777776bc9999999c99ff99b0
  0c999999c9999999cc777777777776bc9999999c99f999b0
  0c999999c9999999cc778887788876bc9999999c999999b0
  0c999999c9999999cc779997799976bc9999999c999999b0
  0c999999c9999999cc779f977f9976bc9999999c999999b0
  0c999999c9999999cc779f97799976bc9999999c999999b0
  0c999999c9999999cc779997799976bc9999999c999999b0
  0ccccccccccccccccc779997799976bcccccccccccccccb0
  0c888888c8888888cc777777777776bc8888888c888888b0
  0c999999c99hhg99cc779997799976bc9999999c999999b0
  0c999999c9hqhhg9cc779997799976bc99hhg99c999999b0
  0c999999chhhhhhgcc779997799976bc9hyhhg9c999999b0
  0c9hhg99chhhhqhgcc779997799976bchhhhhhgc999999b0
  0ch*hhg9chhhhhhgcc779997799976bchhhhyhgc99hhg9b0
  0chhhhg9chhqhhhgcc779997799976bchhhhhhgc9h*hhgb0
  0chhh*g9chhhhhhgcc777777777q76bchhyhhhgc9hhhhgb0
  0chhhhg9chhhhhhgcc777777777q76bchhhhhhgc9hhh*gb0
  0ch*hhg9chhhhhhgcc777777777776bchhhhhhgc9hhhhgb0
  0chhhhg9chhhhhhgcc776666666676bchhhhhhgc9h*hhgb0
  0cggggg9cgggggggcc776666666676bcgggggggc9gggggb0
  0cggggg9cgggggggcc776666666676bcgggggggc9gggggb0
  04444444444444444c776666666676b44444444444444440
  03333323332333333c776666666676b33323333333333330
  03333323333332333c777777777776b33323333332333330
  03333333333332333c777777777776b33333332332333330
  02222222222222222c666666666666b22222222222222220
  .0000000000000000000000000000000000000000000000.
`;

export const glasshouse = sprite(glasshouseArt, { anchor: [0, 60] });

// The emissive layer repaints only the glass: the upright panes in pale lamplight, the
// roof a tone deeper. Frames, the door and the plants stay dark against the glow.
const ROOF_ROWS = 28;
export const glasshouseGlow = sprite(
  glasshouseArt
    .trim()
    .split('\n')
    .map((row, y) => (y < ROOF_ROWS ? row.replace(/[^f59\s]/g, '.').replace(/[f59]/g, 'q') : row.replace(/[^9f8\s]/g, '.').replace(/[9f]/g, 'r').replace(/8/g, 'q')))
    .join('\n'),
  { anchor: [0, 60] },
);
