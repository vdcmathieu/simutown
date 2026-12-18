/** Group walks built entirely out of ordinary walkTo calls and the scene clock. */
import type { Dir } from '../core/types';
import { fmtTile, isWalkable, tileAt, tileCenter, type Tile } from '../world/grid';
import { unknownName } from '../world/names';
import { findPath } from '../world/path';
import { dirBetween } from './timeline';
import type { ActorHandle, FeatureContext } from './types';

type Place = string | [number, number];
type Walk = { speed?: number };
const steps: Record<Dir, [number, number]> = { right: [1, 0], left: [-1, 0], down: [0, 1], up: [0, -1] };

function people(ctx: FeatureContext, actors: readonly ActorHandle[], what: string) {
  if (!actors.length || new Set(actors).size !== actors.length) throw new Error(`${what}: use one or more distinct actors.`);
  const bodies = actors.map((a) => ctx.body(ctx.actorId(a, what), ctx.now()));
  if (bodies.some((b) => !b.exists || !b.visible || b.leaving || b.room !== bodies[0].room)) {
    throw new Error(`${what}: everyone must be visible in the same location.`);
  }
  return bodies;
}

/** Start the leader and trace their footsteps one tile behind, including around corners. */
export function follow(ctx: FeatureContext, follower: ActorHandle, leader: ActorHandle, to: Place, opts: Walk): void {
  const what = `${follower.id}.follow`;
  const [a, b] = people(ctx, [leader, follower], what);
  const { tile, room } = ctx.spot(to, what, a.room);
  const path = findPath(ctx.loc(a.room), tileAt(a.x, a.y), tile);
  if (room !== a.room || !path || path.length < 2) throw new Error(`${what}: choose a reachable destination away from the leader in this location.`);
  const from = tileAt(b.x, b.y);
  if (from.tx === path[1].tx && from.ty === path[1].ty) throw new Error(`${what}: move the follower off the leader's first step.`);
  const s = ctx.scene();
  s.together(() => {
    leader.walkTo(to, opts);
    s.sequence(() => {
      for (const step of path.slice(0, -1)) follower.walkTo([step.tx, step.ty], opts);
      follower.face(leader);
    });
  });
}

/** An ordered line, or a gathering on the walkable tiles closest to a focal point. */
export function assemble(ctx: FeatureContext, at: Place, actors: readonly ActorHandle[], opts: Walk, direction?: Dir): void {
  const what = direction === undefined ? 's.gatherAt' : 's.queueAt';
  const bodies = people(ctx, actors, what);
  const { tile, room } = ctx.spot(at, what, bodies[0].room);
  if (room !== bodies[0].room) throw new Error(`${what}: choose a target in the actors' location.`);
  const town = ctx.loc(room);
  const slots: Tile[] = [];
  if (direction !== undefined) {
    if (!Object.hasOwn(steps, direction)) throw unknownName('direction', String(direction), Object.keys(steps));
    const [dx, dy] = steps[direction];
    for (let i = 0; i < actors.length; i++) {
      const slot = { tx: tile.tx + i * dx, ty: tile.ty + i * dy };
      if (!isWalkable(town, slot.tx, slot.ty)) throw new Error(`${what}: slot ${fmtTile(slot)} is blocked. Try another direction.`);
      slots.push(slot);
    }
  } else {
    // Expand in rings from the centre, leaving the central tile for the speaker.
    const frontier = [tile];
    const seen = new Set([tile.ty * town.w + tile.tx]);
    for (const cur of frontier) {
      for (const [dx, dy] of Object.values(steps)) {
        const tx = cur.tx + dx;
        const ty = cur.ty + dy;
        const key = ty * town.w + tx;
        if (seen.has(key) || !isWalkable(town, tx, ty)) continue;
        seen.add(key);
        frontier.push({ tx, ty });
        slots.push({ tx, ty });
      }
      if (slots.length >= actors.length) break;
    }
    if (slots.length < actors.length) throw new Error(`${what}: too little space around ${fmtTile(tile)}.`);
    // Keep the closest ring and put each person on the nearest remaining spot.
    slots.length = actors.length;
  }
  const s = ctx.scene();
  const centre = tileCenter(tile.tx, tile.ty);
  s.together(() => actors.forEach((actor, i) => {
    const origin = tileAt(bodies[i].x, bodies[i].y);
    const distance = (t: Tile) => Math.abs(origin.tx - t.tx) + Math.abs(origin.ty - t.ty);
    if (direction === undefined) slots.sort((a, b) => distance(a) - distance(b));
    const { tx, ty } = slots.shift()!;
    const facing = direction === undefined ? dirBetween(tileCenter(tx, ty), centre) : opposite[direction];
    s.sequence(() => {
      actor.walkTo([tx, ty], opts);
      actor.face(facing);
    });
  }));
}

const opposite: Record<Dir, Dir> = { left: 'right', right: 'left', up: 'down', down: 'up' };
