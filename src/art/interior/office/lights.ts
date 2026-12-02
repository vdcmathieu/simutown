// Light for an office after dusk: the night view through the window wall, and a strip
// light for the back wall.
import { sprite } from '../../../core/sprite';
import type { PropDef } from '../../../core/types';
import { Canvas, glow } from '../draw';
import { skylineRows } from './grounds';
import { onWall } from './kit';

/** One pane of the window wall: a look of the upper row over a look of the base row (see `skylineRows`). */
type Pane = [upper: number, base: number];

/** Two tiles of the window wall, side by side: the day view, as the wall itself draws it. */
function viewArt([a, b]: [Pane, Pane]): string[] {
  const right = skylineRows(...b);
  return skylineRows(...a).map((row, y) => row + right[y]!);
}

/**
 * The same two tiles after dusk: the glass turns to night sky, darker along the top, the
 * clouds and glints go, the far buildings become dark blocks with a lit window here and
 * there. The frame and the sill stay out of it, so they read dark against the glass.
 * `seed` shifts which windows are lit, so two pieces never light the same ones.
 */
function nightArt(day: string[], seed: number): string {
  return day
    .map((row, y) =>
      [...row]
        .map((ch, x) => {
          if (y >= 25 || !'89f5'.includes(ch)) return '.';
          if (y < 16) return ch === '8' ? '1' : '8';
          if (ch !== 'f') return '8';
          // a far building: one window in five is lit, never two side by side
          return (x * 3 + y * 5 + seed) % 11 === 0 ? 'q' : '1';
        })
        .join(''),
    )
    .join('\n');
}

/**
 * A piece of the tower's window wall, two tiles wide, that turns to the night view after
 * dusk. Each piece has its own two panes and its own lit windows.
 */
function towerWindow(id: string, panes: [Pane, Pane], seed: number): PropDef {
  const day = viewArt(panes);
  // flat: it lies on the wall like the wall's own tiles, without ink, under everything
  return { id, sprite: sprite(day.join('\n'), { anchor: [0, 32] }), emissive: sprite(nightArt(day, seed), { anchor: [0, 32] }), flat: true, castHeight: 0 };
}

// A strip light high on the wall: a white tube in a pale steel fitting.
function stripLightArt(): string {
  const c = new Canvas(32, 32);
  c.rect(4, 3, 24, 1, '4').rect(4, 4, 24, 1, '3');
  c.rect(5, 5, 22, 2, 'c').rect(26, 5, 1, 2, 'b').rect(4, 5, 1, 2, '3').rect(27, 5, 1, 2, '2');
  return c.text();
}

// Six panes, no two alike: three of plain sky, two with a cloud, one with a glint, and no
// piece ends on the far buildings the next one starts with. Laid in an irregular order
// (a b c b a c a) the wall shows no beat.
/** The night view of the window wall (three looks) and the strip light. */
export const lightProps: Record<string, PropDef> = {
  'tower-window': towerWindow('tower-window', [[3, 1], [0, 4]], 0),
  'tower-window-b': towerWindow('tower-window-b', [[1, 2], [3, 0]], 4),
  'tower-window-c': towerWindow('tower-window-c', [[3, 3], [4, 0]], 7),
  'strip-light': onWall('strip-light', stripLightArt(), {
    emissive: glow(stripLightArt(), { c: 'r', b: 'r' }),
    lights: [{ dx: 16, dy: -8, radius: 76, slot: 'ochre.3' }],
  }),
};
