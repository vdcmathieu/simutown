import { recolor, sprite } from '../../core/sprite';

// Clipped green and flowering shrubs, one tile each. Leaves follow the bush recipe: flat
// moss.1, a moss.2 rim one pixel inside the ink on the upper left, a moss.0 underside.
// Flowers are chunky blobs of one strong colour, lit on the upper left.

// A clipped ball on a short stem, in a terracotta pot whose rim shows its top.
export const topiaryBall = sprite(
  `
  .....000000.....
  ...00jiiiii00...
  ..0jiihhhhhhh0..
  .0jihhhhhhhhhg0.
  .0ihhhhhhhhhhg0.
  0ihhhhhhhhhhhgg0
  0ihhhhhhhhhhhgg0
  0ihhhhhhhhhhhgg0
  0ihhhhhhhhhhggg0
  .0hhhhhhhhhhgg0.
  .0ghhhhhhhgggg0.
  ..0gggggggggg0..
  ...00gggggg00...
  .....00vu00.....
  ......0vu0......
  ......0vu0......
  ..000000000000..
  .0zzuuuvuuuuzy0.
  .0zzzzzzzzzzzy0.
  .0yyyyyyyyyyyx0.
  ..0zzzzzzzzzy0..
  ..0zzzzzzzzzy0..
  ..0zzzzzzzzyy0..
  ...0zzzzzzzy0...
  ...0yyyyyyyx0...
  ...000000000....
`,
  { anchor: [0, 26] },
);

// A clipped cone, taller than a person, in the same pot.
export const topiaryCone = sprite(
  `
  .......00.......
  ......0ji0......
  ......0ihg0.....
  .....0jhhg0.....
  .....0ihhgg0....
  ....0jhhhhg0....
  ....0ihhhhgg0...
  ...0jhhhhhhg0...
  ...0ihhhhhhgg0..
  ...0ihhhhhhhg0..
  ..0jhhhhhhhhg0..
  ..0ihhhhhhhhgg0.
  ..0ihhhhhhhhhg0.
  .0jhhhhhhhhhhg0.
  .0ihhhhhhhhhhgg0
  .0ihhhhhhhhhhgg0
  .0ihhhhhhhhhggg0
  .0ghhhhhhhhgggg0
  ..0gggggggggggg0
  ...0000vu000000.
  ......0vu0......
  ..000000000000..
  .0zzuuuvuuuuzy0.
  .0zzzzzzzzzzzy0.
  .0yyyyyyyyyyyx0.
  ..0zzzzzzzzzy0..
  ..0zzzzzzzzzy0..
  ..0zzzzzzzzyy0..
  ...0zzzzzzzy0...
  ...0yyyyyyyx0...
  ...000000000....
`,
  { anchor: [0, 31] },
);

// A rose bush in full flower: four red roses, each with a dark heart, stepping down the
// bush on four different rows, left, right, left, right, so that no two sit side by side.
export const roseBush = sprite(
  `
  ....00000000....
  ..00jiiiiiii00..
  .0jzyhhhhhhhhg0.
  .0iyxyhhhhhhhg0.
  0ihhyyhhhhzyhgg0
  0ihhhhhhhhyxygg0
  0ihhhhhhhhhyygg0
  0ihhhzyhhhhhhgg0
  0ihhhyxyhhhhhgg0
  0ihhhhyyhhhhhgg0
  0ighhhhhhhhzygg0
  0gghhhhhhhhyxyg0
  0ggghhhhhgggyyg0
  .0gggggggggggg0.
  ..0gggggggggg0..
  ...0000000000...
`,
  { anchor: [0, 16] },
);
export const roseBushPink = recolor(roseBush, { 'brick.2': 'steel.5', 'brick.1': 'rose.1', 'brick.0': 'rose.0' });
export const roseBushYellow = recolor(roseBush, { 'brick.2': 'ochre.3', 'brick.1': 'ochre.2', 'brick.0': 'ochre.1' });

// A hydrangea: a low mound all but hidden under five round heads of blue flowers.
export const hydrangea = sprite(
  `
  .....00000000...
  ...00jiii99ii0..
  ..0j99hh9f99hh0.
  .0i9f99h9998hhg0
  0ih9998hh98hhhg0
  0ihh98hhhhhh99g0
  0i99hhh99hh9f990
  09f99h9f99h99980
  09998h9998gg98g0
  0g98hhh98hhgggg0
  .0gggggggggggg0.
  ..000000000000..
`,
  { anchor: [0, 12] },
);
export const hydrangeaPink = recolor(hydrangea, { 'sky.2': 'steel.5', 'sky.1': 'rose.1', 'sky.0': 'rose.0' });

// Lavender: a low cushion of leaves under a haze of plum flower, its top uneven. Set
// several side by side for a row.
export const lavender = sprite(
  `
  ...00..000..00..
  ..0ee00eee00ee0.
  .0eeeeeedeeeeed0
  0eedeeeedeedeed0
  0eedeedeedeedee0
  0deddeddeddeddd0
  0hdhhdhhdhhdhgg0
  0ihhhhhhhhhhhgg0
  0ghhhhhhhhhgggg0
  .0gggggggggggg0.
  ..000000000000..
`,
  { anchor: [0, 11] },
);

// Two sunflowers, taller than a person, their heads turned to the viewer at two heights.
export const sunflowers = sprite(
  `
  ..00000.........
  .0qqqqq0........
  0qqvvvqq0.......
  0qvuuuvq0.......
  0qvuuuvp0.......
  0qqvvvpp0.......
  .0qqppp0.00000..
  ..00hg0.0qqqqq0.
  ...0hg00qqvvvqq0
  ...0hg00qvuuuvq0
  ...0hg00qvuuuvp0
  .000hg00qqvvvpp0
  0jihhg0.0qqppp0.
  0ihhhg0..00hg0..
  0gghhg0...0hg0..
  .000hg0...0hg000
  ...0hg0...0hgih0
  ...0hg00000hhhg0
  ...0hgih0.0hgg0.
  ...0hhhhg00hg00.
  ...0hgggg00hg0..
  ...0hg00000hg0..
  ...0hg0.000hg0..
  ...0hg00jihhg0..
  ...0hg0ihhhhg0..
  ...0hg0gggghg0..
  ...0hg00000hg0..
  ...0hg0...0hg0..
  ...0hg0...0hg0..
  ...0000...0000..
`,
  { anchor: [0, 30] },
);
