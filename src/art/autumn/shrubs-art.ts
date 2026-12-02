import { sprite } from '../../core/sprite';

// Autumn shrubs, on the recipe of the built-in bush: flat lobes, a shaded underside, a lit
// rim along the upper left, a closed ink outline and a flat foot.

// A shrub that has turned red: a crown lobe left of centre, a smaller lobe tucked under it
// on the right and a low one in front on the left, so the top steps down on both sides
// and it cannot be taken for a raked pile. The ink dips a pixel into each seam, the crown
// shades the two lobes it overhangs, and a few ochre leaves hang among the red.
export const autumnBush = sprite(
  `
  .....00000......
  ...00zzzzz00....
  ..0zzyyyyyyy0...
  ..0zyypyyyy0000.
  ..0zyyypyyy0zzy0
  .00zyyyyyyxzyyy0
  0zz0yyyyyyxzyyy0
  0zyyxyyyyyxyypx0
  0zyyyxyyyxxyyyx0
  0xyyyyxxxxyyyxx0
  .0xxxxxxxxxxxx0.
  ..000000000000..
`,
  { anchor: [0, 12] },
);

// A low, wide bush heavy with red berries: three green lobes, the middle one tallest,
// and 2x2 berries spread so that no two sit side by side.
export const berryBush = sprite(
  `
  .............000000.............
  ...........00jiiiig00...........
  .........00jjhhhhhhig00.........
  ........0jjhhhhhhhhhhhg0........
  .....0000jhhhhhhhhhhhhg0........
  ....0jiiihhhzyhhhhhhhhhg000.....
  ..00jhhhhhhhyxhhhhhhhhhhhgg00...
  .0jjhhhhhhhhhhhhhhhhhhhhhghig0..
  .0jhhhhhhhhhhhhhhhhhhhhhhghhhg0.
  0jhhhzyhhhhhhhhhhhzyhhhhhghhhg0.
  0ihhhyxhhhhhhhhhhhyxhhhhhzyhhhg0
  0ihhhhhhhhhhhhhhhhhhhhhhhyxhhhg0
  0ghhhhhghhzyhhhhhhhhhhhhghhhhhg0
  0ghhhhhgghyxhhhzyhhhhzygghhhhgg0
  .0gghhhhghhhghhyxhhghyxghhhhgg0.
  .0gggggggggggggggggggggggggggg0.
  ..0gggggggggggggggggggggggggg0..
  ...00000000000000000000000000...
`,
  { anchor: [0, 18] },
);
