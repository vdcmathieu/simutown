/** Teaching graphics: script-time snapshots, indexed by location or chart corner. */
import { type Slot, isSlot, SLOTS } from '../core/palette';
import type { FrameState, Graphic } from '../core/types';
import { unknownName } from '../world/names';
import { checkItem, type Item } from './interactions';
import { settleByKey } from './timeline';
import type { ActorHandle, FeatureContext, Target } from './types';

export { compare, type CompareOptions } from './compare';

/** Colour and optional short caption for a value above a place or person. */
export interface GraphicOptions {
  label?: string;
  slot?: Slot;
}

/** Fixed scale and screen position for a miniature history plot. */
export interface ChartOptions {
  max?: number;
  corner?: Extract<Graphic, { kind: 'chart' }>['corner'];
  slot?: Slot;
}

type Count = number | { item: Item } | null;
type LinkOptions = { hold?: number; slot?: Slot };

/** Numeric readouts and the paths through which influence spreads. */
export interface GraphicsBuilder {
  /** Instant. Replace the number on this target, or clear with null. */
  counter(target: Target, value: Count, opts?: GraphicOptions): void;
  /** Instant. Set a bar on this target to a fraction (0 to 1), or clear with null. */
  meter(target: Target, value: number | null, opts?: GraphicOptions): void;
  /** Instant. Replace the history in this corner with equally spaced samples, or clear with null. */
  chart(label: string, values: readonly number[] | null, opts?: ChartOptions): void;
  /** Draw several directed links at the same time. */
  network(edges: readonly (readonly [ActorHandle, ActorHandle])[], opts?: LinkOptions): void;
  /** Follow one chain of influence, one link at a time. */
  chain(path: readonly ActorHandle[], opts?: LinkOptions): void;
}

type Anchor = ReturnType<FeatureContext['labelKey']>;
interface Cue {
  start: number;
  end: number;
  target?: Anchor;
  item?: Item;
  graphic: Graphic;
}

const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;

function colour(slot: Slot = 'ochre.2'): Slot {
  if (!isSlot(slot)) throw unknownName('palette slot', String(slot), SLOTS);
  return slot;
}

function checkLabel(label: string, what: string): void {
  if (typeof label !== 'string' || !label.trim() || /[\r\n]/.test(label)) {
    throw new Error(`${what} needs a non-empty, one-line label.`);
  }
}

// Resolved after camera cuts: a named place and its tile address the same readout.
function key({ graphic, target }: Cue): string {
  if (graphic.kind === 'chart') return graphic.corner;
  const { actor, room, at } = target!;
  return JSON.stringify([graphic.kind, actor, room, at?.x, at?.y]);
}

/** Collect cuts to a readout in script order and settle replacements in film order. */
export function createGraphics(ctx: FeatureContext) {
  let cues: Cue[] = [];
  function record(graphic: Graphic, clear: boolean, what: string, target?: Anchor, item?: Item) {
    const start = ctx.advance(0);
    cues.push({ start, end: clear ? start : Infinity, graphic, target, item });
    ctx.beat(start, start, what, target?.actor);
  }

  function readout(kind: 'meter' | 'counter', at: Target, input: Count, { label, slot }: GraphicOptions = {}) {
    const target = ctx.labelKey(at, `s.${kind}`);
    let item: Item | undefined;
    let value = input;
    if (kind === 'counter' && input !== null && typeof input === 'object') {
      item = input.item;
      checkItem(item);
      value = 0;
    }
    if (label !== undefined) checkLabel(label, `s.${kind}`);
    if (value !== null && (typeof value !== 'number' || !Number.isFinite(value))) throw new Error(`s.${kind} needs a finite number or null to clear.`);
    if (value !== null && kind === 'meter' && (value < 0 || value > 1)) throw new Error('s.meter needs a fraction between 0 and 1.');
    const subject = typeof at === 'string' ? at : Array.isArray(at) ? `[${at.join(', ')}]` : at.id;
    record({ kind, label, value: value ?? 0, slot: colour(slot) }, value === null,
      `${kind}${label ? ' ' + label : ''} on ${subject}: ${item ?? value ?? 'cleared'}`, target, item);
  }

  const builder: GraphicsBuilder = {
    counter: (target, value, opts) => readout('counter', target, value, opts),
    meter: (target, value, opts) => readout('meter', target, value, opts),
    chart(label, values, { corner = 'top-right', max, slot } = {}) {
      checkLabel(label, 's.chart');
      if (!corners.includes(corner)) throw unknownName('chart corner', String(corner), corners);
      if (values !== null && (!Array.isArray(values) || !values.length)) {
        throw new Error('s.chart needs a non-empty array of samples or null to clear.');
      }
      const samples = [...(values ?? [])];
      let peak = 0;
      for (const n of samples) {
        if (!Number.isFinite(n) || n < 0) throw new Error('s.chart needs finite, non-negative samples.');
        peak = Math.max(peak, n);
      }
      if (max !== undefined && (!Number.isFinite(max) || max <= 0 || max < peak)) {
        throw new Error(`s.chart max must be positive, finite and at least the highest sample (${peak}).`);
      }
      record({ kind: 'chart', label, values: samples, slot: colour(slot), corner, max: max ?? (peak || 1) },
        values === null, `chart ${label} in ${corner}: ${samples.at(-1) ?? 'cleared'}`);
    },
    network(edges, opts = {}) {
      if (!Array.isArray(edges) || !edges.length) throw new Error('s.network needs at least one pair of actors.');
      colour(opts.slot);
      const s = ctx.scene();
      s.together(() => {
        for (const edge of edges) {
          if (!Array.isArray(edge) || edge.length !== 2) throw new Error('s.network expects [from, to] pairs.');
          s.link(edge[0], edge[1], opts);
        }
      });
    },
    chain(path, opts = {}) {
      if (!Array.isArray(path) || path.length < 2) throw new Error('s.chain needs at least two actors.');
      colour(opts.slot);
      const s = ctx.scene();
      s.sequence(() => {
        for (let i = 1; i < path.length; i++) s.link(path[i - 1]!, path[i]!, opts);
      });
    },
  };
  return {
    builder,
    settle() {
      cues = settleByKey(cues, key).filter(c => c.end > c.start);
    },
    frame(state: FrameState) {
      for (const { start, end, graphic, target, item } of cues) {
        if (state.t < start || state.t >= end) continue;
        if (graphic.kind === 'chart') {
          (state.graphics ??= []).push({ ...graphic, values: [...graphic.values] });
        } else if (target?.actor !== undefined) {
          const owner = state.actors.find(a => a.id === target.actor);
          if (!owner || (owner.opacity ?? 1) <= 0) continue;
          const value = item ? owner.inventory?.[item] ?? 0 : graphic.value;
          (state.graphics ??= []).push({ ...graphic, actor: target.actor, value });
        } else if (target?.at && target.room === state.interior) {
          const { x, y } = target.at;
          const value = item ? state.resources?.find(r => r.x === x && r.y === y && r.item === item)?.amount ?? 0 : graphic.value;
          (state.graphics ??= []).push({ ...graphic, at: { x, y }, value });
        }
      }
    },
  };
}
