import { FRAME_H, FRAME_W, type Scene } from '../core/types';

/** Scene title and headings shared by every frame of a comparison. */
export interface CompareOptions {
  title?: string;
  left?: string;
  right?: string;
}

/**
 * Play two scenes side by side, freezing the shorter one at its end.
 * Each panel keeps its own camera centre and zoom. Compose for half the usual width.
 */
export function compare(left: Scene, right: Scene, opts: CompareOptions = {}): Scene {
  for (const scene of [left, right]) {
    if (typeof scene?.frame !== 'function') throw new Error('compare expects two scenes.');
    if (scene.frame(0).comparison) throw new Error('compare cannot nest another comparison.');
  }
  const title = opts.title ?? `${left.title} / ${right.title}`;
  const duration = Math.max(left.duration, right.duration);
  const a = opts.left ?? left.title;
  const b = opts.right ?? right.title;
  for (const label of [title, a, b]) {
    if (typeof label !== 'string' || !label.trim() || /[\r\n]/.test(label)) {
      throw new Error('compare needs a non-empty, one-line title and headings.');
    }
  }
  const beats = [left, right].flatMap((side, i) => (side.beats ?? []).map(beat => ({
    ...beat, what: `${i === 0 ? 'Left' : 'Right'}: ${beat.what}`,
  }))).sort((x, y) => x.start - y.start);
  return {
    title, town: left.town, duration, fps: Math.max(left.fps, right.fps), width: FRAME_W, height: FRAME_H,
    cast: [...new Set([...(left.cast ?? []), ...(right.cast ?? [])])], beats,
    frame(time) {
      const t = Number.isFinite(time) ? Math.min(duration, Math.max(time, 0)) : 0;
      const panel = (s: Scene, label: string) => ({
        town: s.town, art: s.art, state: s.frame(Math.min(t, s.duration)), label,
      });
      const comparison = { left: panel(left, a), right: panel(right, b) };
      const { camera, timeOfDay } = comparison.left.state;
      return { t, camera, timeOfDay, actors: [], bubbles: [], comparison };
    },
  };
}
