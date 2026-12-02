import { sprite } from '../../core/sprite';

// Autumn shrubs, on the recipe of the built-in bush: flat lobes, a shaded underside, a lit
// rim along the upper left, a closed ink outline and a flat foot.

// A shrub that has turned red, thin enough at the foot to show its two woody stems: a
// tall lobe on the left, a small one tucked against its right side.
export const autumnBush = sprite(
  `
  .....0000.......
  ...00zzyy00.00..
  ..0zzyyyyyy0zy0.
  .0zyyyyyyyyxyyx0
  .0zyyyyyyyyxyyx0
  0zzyyyyyyyxxyyx0
  0zyyxxyyyxzyyxx0
  0zyyyyxxxyyyyyx0
  0yyyyyyxyyyyyxx0
  0xyyyyyxyyyyxx0.
  .0xxxxxxxxxxx0..
  ..000vu0vu000...
  ....0vu0vu0.....
  ....0000000.....
`,
  { anchor: [0, 14] },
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
