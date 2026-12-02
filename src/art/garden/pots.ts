import { sprite } from '../../core/sprite';

// Things a gardener leaves about: a lemon tree in its pot, a watering can.

// A potted lemon tree. Its crown is loose, not clipped: a large lobe on the upper left
// over a smaller one on the lower right. Three lemons, each on rows of its own.
export const lemonTree = sprite(
  `
  ...000000.......
  .00jiiiii00.....
  0jihhhhqqhh0....
  0ihhhhhqphhg0...
  0ihhhhhhhhhg000.
  0ihqqhhhhhhgiih0
  0ihqphhhhhgghhg0
  0ihhhhhhhgghhhg0
  0ighhhhhgghqqhg0
  .0gghhhgghhqphg0
  ..0ggggghhhhhgg0
  ...0000ggggggg0.
  ......0vu00000..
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
  { anchor: [0, 25] },
);

// A painted watering can. We see into its open top: a rim round a dark mouth, with the
// rim's shade under it. A spout rises to the left and a loop handle stands on the right.
export const wateringCan = sprite(
  `
  .....000000.....
  ....07777770000.
  .00.076666777770
  0770077777777770
  0677066666600770
  .067777777600770
  ..06777777600770
  ...0077777677760
  ....07777766660.
  ....0666666000..
  .....000000.....
`,
  { anchor: [0, 11] },
);
