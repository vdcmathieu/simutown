import { sprite, type Sprite } from '../../core/sprite';

/**
 * A text grid as a prop sprite: anchored at its bottom-left corner, [0, h], so it stands
 * on the bottom-left corner of its origin tile and rises above it.
 */
export function up(art: string): Sprite {
  const s = sprite(art);
  return { ...s, ax: 0, ay: s.h };
}
