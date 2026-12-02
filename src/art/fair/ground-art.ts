/**
 * The mown lawn of the green: the grass of the town, cut in stripes. The palette has no
 * green near enough to moss.2 to fill a band quietly, so a stripe is drawn at its edge
 * only: every tile carries, on the same row, a thin broken line of sunlit grass (moss.3)
 * where the mower turned. The lines run east to west across any number of tiles whatever
 * variant the renderer picks, a tile apart, and the lawn between them stays the flat
 * grass of the town.
 */
import { type Sprite, sprite } from '../../core/sprite';
import { ground } from '../terrain/ground';

/** The row of a tile on which the mower's line lies. */
const LINE = 8;

/** A lawn tile whose line is the given runs, each as [first column, length]. */
function mown(...runs: (readonly [x: number, length: number])[]): Sprite {
  return ground('moss.2', ...runs.map(([x, length]) => [sprite('j'.repeat(length)), x, LINE] as const));
}

/**
 * Six looks. The runs are 3 to 16 pixels long, the gaps between them are uneven too, and
 * half the tiles run off a side, so the line reads as one faint streak with breaks: never
 * as even dashes, and never with a gap on every tile joint.
 */
export const stripedLawnTiles: Sprite[] = [
  mown([0, 9]),
  mown([4, 12]),
  mown([0, 3], [6, 6]),
  mown([2, 11]),
  mown([0, 16]),
  mown([8, 5]),
];
