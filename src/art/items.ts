/** Pocket-sized objects. The anchor at the centre follows the arc of a handoff. */
import { sprite, type Sprite } from '../core/sprite';

const icon = (rows: string): Sprite => sprite(rows, { anchor: [5, 5] });

/** The objects that can be held, traded or stacked in a scene. */
export const items = {
  coin: icon(`
    ...0000...
    ..0r55r0..
    .0rqqqqp0.
    .05qppqq0.
    .0rqpqqp0.
    .0qqppqp0.
    .0pqqqpo0.
    ..0pppo0..
    ...0000...
  `),
  bread: icon(`
    ..........
    ....00000.
    ..00rpqqq0
    .0rqprppp0
    0qrqprppo0
    0ppprppo0.
    0opppo00..
    .00000....
    ..........
  `),
  apple: icon(`
    ...0.000..
    ...00ji0..
    ....0h0...
    ..00u000..
    .0zzzyyy0.
    .0z5zyyx0.
    .0zzyyyx0.
    ..0yxyx0..
    ...0000...
  `),
  fish: icon(`
    ..........
    ....00....
    ...0990...
    0009ff0000
    0ff90999f0
    0fffff990.
    .0ccc009f0
    ..000..000
    ..........
  `),
  letter: icon(`
    ..........
    0000000000
    0acccccca0
    0caccaccb0
    0ccayybcc0
    0ccbyybcc0
    0baccccab0
    0000000000
    ..........
  `),
  wood: icon(`
    ..........
    .....0000.
    ...00wwww0
    .00wwvvvv0
    0wwwvvuuu0
    0babuuu00.
    0aba000...
    .000......
    ..........
  `),
};
