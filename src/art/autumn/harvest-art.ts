import { recolor, sprite } from '../../core/sprite';
import { compose } from './kit';

// The harvest: pumpkins, a carved lantern, a basket of apples and a crate of squash.
// Standing props with a closed ink outline, lit from the upper left; the basket and the
// crate show what is in them from above.

// A prize pumpkin: a fat ribbed ball with a green stalk.
export const pumpkin = sprite(
  `
  .......00.......
  ......0hg0......
  ...0000hg0000...
  ..0qqqpoopppo0..
  .0qqppopppoppo0.
  0qqpppoppppoppo0
  0qppppoppppoppo0
  0qppppoppppoppo0
  0pppppoppppopoo0
  .0pppopppppooo0.
  ..0ooooooooo00..
  ...000000000....
`,
  { anchor: [0, 12] },
);

// A smaller pumpkin, for piles.
export const pumpkinSmall = sprite(
  `
  .....00.....
  ..000hg000..
  .0qqpopppo0.
  0qqppoppopo0
  0qpppoppopo0
  0qpppoppopo0
  0ppppoppooo0
  .0oooooooo0.
  ..00000000..
`,
  { anchor: [0, 9] },
);
// The same in pale yellow: a squash among the pumpkins.
const squashSmall = recolor(pumpkinSmall, { 'ochre.0': 'ochre.1', 'ochre.1': 'ochre.2', 'ochre.2': 'ochre.3' });

// Three pumpkins and a squash heaped up: one behind, two in front.
export const pumpkinPile = compose(32, 20, [pumpkin, 8, 0], [pumpkin, 0, 8], [squashSmall, 19, 3], [pumpkin, 15, 8]);

// A pumpkin carved into a lantern: two triangle eyes and a jagged grin, dark by day.
const lanternArt = `
  .......00.......
  ......0hg0......
  ...0000hg0000...
  ..0qqqppppppo0..
  .0qqpppppppppo0.
  0qqppuppppupppo0
  0qppuuuppuuuppo0
  0qppppppppppppo0
  0pppupupupuppoo0
  .0ppuuuuuuuooo0.
  ..0ooooooooo00..
  ...000000000....
`;
export const pumpkinLantern = sprite(lanternArt, { anchor: [0, 12] });
// The emissive layer keeps only the carved holes, lit by the candle inside.
export const pumpkinLanternGlow = sprite(lanternArt.replace(/[^u\s]/g, '.').replace(/u/g, 'q'), { anchor: [0, 12] });

// A wicker basket heaped with red apples.
export const appleBasket = sprite(
  `
  ......0000......
  ....00zyyx00....
  ...0zyxyyxzy0...
  ..0yyyxxxxyyx0..
  .0wwwwwwwwwwwv0.
  .0vvvvvvvvvvvu0.
  ..0wwvwwvwwvu0..
  ..0vvvvvvvvvu0..
  ..0wwvwwvwwvu0..
  ..0wwvwwvwwvu0..
  ...0uuuuuuuu0...
  ....00000000....
`,
  { anchor: [0, 12] },
);

// A crate of squash: a green one, a yellow one and an orange one above the rim.
export const squashCrate = sprite(
  `
  ......0000......
  ..0000rqqp0000..
  .0ihhg0qqp0qpp0.
  .0hhhhg0qqp0ppo0
  .0hhhgg0qp0ppoo0
  0wwwwwwwwwwwwwv0
  0vvvvvvvvvvvvvu0
  0uuuuuuuuuuuuuu0
  0wwvvvvvvvvvvuu0
  0wwvvvvvvvvvvuu0
  0wwuuuuuuuuuuuu0
  0wwvvvvvvvvvvuu0
  0wwvvvvvvvvvvuu0
  0uuuuuuuuuuuuuu0
  .00000000000000.
`,
  { anchor: [0, 15] },
);
