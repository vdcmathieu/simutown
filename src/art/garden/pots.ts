import { sprite } from '../../core/sprite';

// Things a gardener leaves about: a lemon tree in its pot, a watering can.

// A potted lemon tree: a loose round crown with four lemons, in a terracotta pot.
export const lemonTree = sprite(
  `
  ....0000000.....
  ..00jiiiiii00...
  .0jihhhhhqqhh0..
  .0ihqqhhhqphhg0.
  0ihhqphhhhhhhgg0
  0ihhhhhhhhhhhgg0
  0ihhhhhhhhhqqgg0
  0ihhhhqqhhhqpgg0
  0ighhhqphhhhggg0
  .0gghhhhhhgggg0.
  ..0gggggggggg0..
  ...00gggggg00...
  .....00vu00.....
  ......0vu0......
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

// A painted watering can: the open top, a rose on a long spout to the left, a loop handle.
export const wateringCan = sprite(
  `
  ......000000....
  .....06666660...
  .000.07777760000
  0777007777760770
  0667007777760070
  .007707777760070
  ...0677777760760
  ....00777776000.
  .....07777760...
  .....07777660...
  .....06666660...
  ......000000....
`,
  { anchor: [0, 12] },
);
