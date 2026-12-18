/** A pile sits on the floor, a gift arcs over the ground between its endpoints. */
import { items } from '../art/items';
import type { Lut } from '../core/palette';
import type { ArtRegistry, FrameState } from '../core/types';
import { blitSprite, type View } from './view';

// One to three overlapping icons hint at quantity even without a counter.
function stack(v: View, lut: Lut, item: string, amount: number, x: number, y: number): void {
  const sprite = items[item as keyof typeof items];
  if (!Object.hasOwn(items, item)) return;
  const n = Math.min(3, amount);
  for (let i = 0; i < n; i++) {
    blitSprite(v, sprite, Math.round(x + (n - 1) - 2 * i), Math.round(y - (n - 1) + 2 * i), lut);
  }
}

/** Draw piles below walkers so a pile never obscures someone's feet. */
export function drawResources(v: View, lut: Lut, state: FrameState): void {
  for (const p of state.resources ?? []) stack(v, lut, p.item, p.amount, p.x, p.y - 4);
}

/** Draw objects in transit at hand height, rising then falling as they change hands. */
export function drawInteractions(v: View, lut: Lut, _art: ArtRegistry, state: FrameState): void {
  if (!state.transfers?.length) return;
  const point = (end: string | { x: number; y: number }) => {
    if (typeof end !== 'string') return { x: end.x, y: end.y - 4 };
    const actor = state.actors.find((a) => a.id === end);
    if (actor) return { x: actor.x, y: actor.y - 7 };
  };
  for (const transfer of state.transfers) {
    const { progress: u, item, amount } = transfer;
    const a = point(transfer.from);
    const b = point(transfer.to);
    if (!a || !b) continue;
    const arc = 4 * u * (1 - u);
    // A trade in both directions at once needs two arcs, one above the other.
    // For a north-south handoff, bow out to the side to avoid crossing a face.
    const vertical = Math.abs(b.x - a.x) < 14;
    const swap = state.transfers.some(other => other !== transfer && other.to === transfer.from && other.from === transfer.to);
    const side = vertical ? (swap && b.y < a.y ? -13 : 13) : 0;
    const lift = swap && !vertical ? (b.x > a.x ? 10 : -4) : 6;
    // Keep the arc between the outstretched hands, clear of the faces at both ends.
    const inset = vertical ? 0 : Math.sign(b.x - a.x) * Math.min(7, Math.abs(b.x - a.x) / 3);
    const x = a.x + (b.x - a.x) * u + side * arc;
    const hand = (typeof transfer.from === 'string' ? 1 - u : 0) - (typeof transfer.to === 'string' ? u : 0);
    stack(v, lut, item, amount, x + inset * hand, a.y + (b.y - a.y) * u - lift * arc);
  }
}
