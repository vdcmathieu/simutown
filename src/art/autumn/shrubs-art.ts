import { sprite } from '../../core/sprite';

// Autumn shrubs, on the recipe of the built-in bush: flat lobes, a shaded underside, a lit
// rim along the upper left, a closed ink outline and a flat foot.

// A shrub that has turned red: a tall lobe on the left and a small one tucked against
// its right side, with one seam between them that runs down into the shaded foot.
export const autumnBush = sprite(
  `
  .....0000.......
  ...00zzzy00.00..
  ..0zzyyyyyy0zz0.
  .0zyyyyyyyyxyyy0
  .0zyyyyyyyyxyyx0
  0zzyyyyyyyyxyyx0
  0zyyyyyyyyyxyyx0
  0zyyyyyyyyxxyyx0
  0zyyyyyyyxxyyxx0
  0xxyyyyxxxxyxxx0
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
