import { sprite } from '../../core/sprite';
import { pumpkinSmall } from './harvest-art';
import { compose, outlined } from './kit';

// The harvest table: a trestle table with a red runner, and the harvest laid out on it.

// The table alone, 18 pixels tall like the tables indoors: a 6-row top with one board
// line, a 3-row apron, two stout legs. The runner lies across the middle and hangs over
// the front.
const table = outlined(`
  ................................
  .wwwwwwwwwwcyyyyyyyycwwwwwwwwwv.
  .wwwwwwwwwwcyyyyyyyycwwwwwwwwwv.
  .vvvvvvvvvvcyyyyyyyycvvvvvvvvvv.
  .wwwwwwwwwwcyyyyyyyycwwwwwwwwwv.
  .wwwwwwwwwwcyyyyyyyycwwwwwwwwwv.
  .wwwwwwwwwwcyyyyyyyycwwwwwwwwwv.
  .vvvvvvvvvvaxxxxxxxxavvvvvvvvvu.
  .vvvvvvvvvvcyyyyyyyycvvvvvvvvvu.
  .uuuuuuuuuucyyyyyyyycuuuuuuuuuu.
  ..wv.......cyyyyyyyyc......vu...
  ..wv.......axxxxxxxxa......vu...
  ..wv.......................vu...
  ..wv.......................vu...
  ..wv.......................vu...
  ..wv.......................vu...
  ..wv.......................vu...
  ................................
`);

// A pie with a golden crust.
const pie = sprite(`
  ..000000..
  .0rqqqqp0.
  0rqpqpqpp0
  0pppppppo0
  .00000000.
`);
// A stoneware jug of cider.
const jug = sprite(`
  ..000..
  ..0z0..
  .00y00.
  .0zyx0.
  0zzyyx0
  0zyyyx0
  0zyyyx0
  0zyyyx0
  .0xxx0.
  ..000..
`);
// An apple.
const apple = sprite(`
  .000.
  0zyy0
  0yyx0
  .000.
`);

/** The table with a pumpkin, a pie, a jug and two apples standing on its top. */
export const harvestTable = compose(32, 26, [table, 0, 8], [pumpkinSmall, 0, 4], [pie, 11, 8], [jug, 20, 2], [apple, 25, 7], [apple, 27, 10]);
