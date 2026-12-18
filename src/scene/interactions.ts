/** Balances, affiliations and exchanges are tracks on the scene clock. */
import { items } from '../art/items';
import type { Dir, FrameState, Transfer } from '../core/types';
import { fmtTile, isWalkable, tileAt, tileCenter } from '../world/grid';
import { unknownName } from '../world/names';
import { assemble, follow } from './formations';
import { where, type Room } from './locations';
import type { Pt } from './timeline';
import type { ActorHandle, FeatureContext } from './types';

/** A built-in tradeable object. */
export type Item = keyof typeof items;
/** Non-negative whole units, with absent entries worth zero. */
export type Inventory = Partial<Record<Item, number>>;
type Place = string | [number, number];

/** Starting goods for a villager. */
export interface InteractionOptions {
  inventory?: Inventory;
}

/** Calls on one villager. A transfer takes 0.8 seconds and moves one unit by default. */
export interface InteractionActor {
  /** Units on hand at the script clock, counting calls made so far. */
  count(item: Item): number;
  give(to: ActorHandle, item: Item, amount?: number): void;
  take(at: Place, item: Item, amount?: number): void;
  drop(at: Place, item: Item, amount?: number): void;
  /** A persistent emote, replaced briefly by any temporary emote. Null clears it. */
  mark(icon: string | null): void;
  /** Set or clear this villager's group. */
  join(group: string | null): void;
  /** A repeated working gesture. Defaults to 1.5 seconds. */
  work(seconds?: number): void;
  /** Send the leader to the destination and walk in their footsteps. */
  follow(leader: ActorHandle, to: Place, opts?: { speed?: number }): void;
}

/** Calls for arranging a group or supplying a pile on the ground. */
export interface InteractionBuilder {
  /** Set a pile's balance. Tile coordinates refer to the camera's location. */
  stock(at: Place, item: Item, amount: number): void;
  /** Members in casting order at the script clock, counting calls made so far. */
  members(group: string): ActorHandle[];
  /** Line up from the first slot out in the given direction (default right). */
  queueAt(at: Place, actors: readonly ActorHandle[], opts?: { direction?: Dir; speed?: number }): void;
  /** Gather around a central point, facing it. */
  gatherAt(at: Place, actors: readonly ActorHandle[], opts?: { speed?: number }): void;
}

interface Change {
  t: number;
  item: Item;
  amount: number;
  set?: boolean;
}
interface Tag {
  t: number;
  value: string | null;
}
interface Person {
  goods: Change[];
  groups: Tag[];
  marks: Tag[];
}
interface Pile {
  at: Pt;
  room: Room;
  goods: Change[];
}
type Endpoint = string | { room: Room; at: Pt };
interface Handoff {
  start: number;
  end: number;
  room: Room;
  from: Endpoint;
  to: Endpoint;
  item: Item;
  amount: number;
}

const HANDOFF = 0.8;

/** Shared validation for goods, handoffs and inventory counters. */
export function checkItem(item: Item): void {
  if (typeof item !== 'string' || !Object.hasOwn(items, item)) throw unknownName('item', String(item), Object.keys(items));
}

function checkUnits(item: Item, amount: number, allowZero = false): void {
  checkItem(item);
  if (!Number.isSafeInteger(amount) || amount < (allowZero ? 0 : 1)) {
    throw new Error(`${item}: expected a ${allowZero ? 'non-negative' : 'positive'} whole number of units, got ${amount}.`);
  }
}

function checkGroup(group: string): void {
  if (typeof group !== 'string' || !group.trim()) throw new Error('Expected a non-empty group name.');
}

function tagAt(track: Tag[], t: number): string | undefined {
  let latest: Tag | undefined;
  for (const tag of track) if (tag.t <= t && (!latest || latest.t <= tag.t)) latest = tag;
  return latest?.value ?? undefined;
}

// Only the final settlement validates funds: a later branch of together may supply an earlier payment.
function balances(changes: Change[], t: number, owner?: string, pile = false): Inventory {
  const out: Inventory = {};
  for (const [i, c] of changes.entries()) {
    if (c.t > t) continue;
    const n = (c.set ? 0 : out[c.item] ?? 0) + c.amount;
    if (owner !== undefined && (n < 0 || !Number.isSafeInteger(n))) {
      throw new Error(`${owner}: ${n < 0 ? 'not enough' : 'too many'} ${c.item} at ${c.t.toFixed(2)}s (balance would be ${n}).`);
    }
    out[c.item] = n;
    if (pile && changes[i + 1]?.t !== c.t && Object.values(out).filter(n => n > 0).length > 1) {
      throw new Error(`${owner}: use a separate tile for each kind of item.`);
    }
  }
  return out;
}

/** Record interaction calls, settle parallel changes, and sample them without mutating the timeline. */
export function createInteractions(ctx: FeatureContext) {
  const { now, beat } = ctx;
  const people = new Map<string, Person>();
  const piles = new Map<string, Pile>();
  const pending: { anchor: { room?: Room; at?: Pt }; change: Change }[] = [];
  const flights: Handoff[] = [];

  const change = (end: Endpoint, entry: Change) => {
    if (typeof end === 'string') people.get(end)!.goods.push(entry);
    else pending.push({ anchor: end, change: entry });
  };

  function move(id: string, from: Endpoint, to: Endpoint, item: Item, amount: number, text: string) {
    checkUnits(item, amount);
    const start = ctx.advance(HANDOFF);
    const end = start + HANDOFF;
    for (const who of [from, to]) if (typeof who === 'string') ctx.touch(who, start);
    const room = ctx.body(id, start).room;
    flights.push({ start, end, room, from, to, item, amount });
    change(from, { t: start, item, amount: -amount });
    change(to, { t: end, item, amount });
    beat(start, end, text, id);
  }

  function actor(id: string, opts: InteractionOptions): InteractionActor {
    const p: Person = { goods: [], groups: [], marks: [] };
    people.set(id, p);
    if (opts.inventory !== undefined && (!opts.inventory || typeof opts.inventory !== 'object' || Array.isArray(opts.inventory))) {
      throw new Error(`${id}: inventory should be an object such as { coin: 3 }.`);
    }
    for (const [k, amount] of Object.entries(opts.inventory ?? {})) {
      const item = k as Item;
      checkUnits(item, amount, true);
      p.goods.push({ t: now(), item, amount });
    }
    const pile = (at: Place, what: string) => {
      const { room, tile } = ctx.spot(at, what, ctx.body(id, now()).room);
      return { room, at: tileCenter(tile.tx, tile.ty) };
    };
    return {
      count(item) {
        checkItem(item);
        return balances(p.goods, now())[item] ?? 0;
      },
      give(to, item, amount = 1) {
        const recipient = ctx.actorId(to, `${id}.give`);
        if (recipient === id) throw new Error(`${id}.give: choose another actor.`);
        move(id, id, recipient, item, amount, `gives ${amount} ${item} to ${recipient}`);
      },
      take(at, item, amount = 1) {
        move(id, pile(at, `${id}.take`), id, item, amount, `takes ${amount} ${item} from ${JSON.stringify(at)}`);
      },
      drop(at, item, amount = 1) {
        move(id, id, pile(at, `${id}.drop`), item, amount, `drops ${amount} ${item} at ${JSON.stringify(at)}`);
      },
      mark(icon) {
        if (icon !== null && (typeof icon !== 'string' || !Object.hasOwn(ctx.art.emotes, icon))) throw unknownName('emote', String(icon), Object.keys(ctx.art.emotes));
        p.marks.push({ t: now(), value: icon });
        beat(now(), now(), icon === null ? 'clears mark' : `marks ${icon}`, id);
      },
      join(group) {
        if (group !== null) checkGroup(group);
        p.groups.push({ t: now(), value: group });
        beat(now(), now(), group === null ? 'leaves group' : `joins ${group}`, id);
      },
      work(seconds = 1.5) {
        ctx.handle(id).pose('work', { hold: seconds });
      },
      follow(leader, to, opts = {}) {
        follow(ctx, ctx.handle(id), leader, to, opts);
      },
    };
  }

  const builder: InteractionBuilder = {
    stock(at, item, amount) {
      checkUnits(item, amount, true);
      pending.push({ anchor: ctx.labelKey(at, 's.stock'), change: { t: now(), item, amount, set: true } });
      beat(now(), now(), `stocks ${amount} ${item} at ${JSON.stringify(at)}`);
    },
    members(group) {
      checkGroup(group);
      return [...people].filter(([, p]) => tagAt(p.groups, now()) === group).map(([id]) => ctx.handle(id));
    },
    queueAt(at, actors, opts = {}) {
      assemble(ctx, at, actors, { speed: opts.speed }, opts.direction ?? 'right');
    },
    gatherAt(at, actors, opts = {}) {
      assemble(ctx, at, actors, opts);
    },
  };

  function settle() {
    for (const f of flights) {
      for (const endpoint of [f.from, f.to]) {
        if (typeof endpoint !== 'string') {
          if (endpoint.room !== f.room) throw new Error('The pile and the actor must be in the same location.');
          continue;
        }
        for (const b of ctx.bodyChanges(endpoint, f.start, f.end)) {
          if (!b.exists || !b.visible || b.leaving || b.room !== f.room) {
            throw new Error(`Exchanging ${f.item} at ${f.start.toFixed(2)}s: ${endpoint} must stay visible in the same location.`);
          }
        }
      }
    }
    for (const { anchor, change } of pending) {
      const { room, at } = anchor;
      if (!at) throw new Error('s.stock: expected a tile or a named place.');
      const tile = tileAt(at.x, at.y);
      const key = `pile at ${fmtTile(tile)} ${where(room)}`;
      if (!isWalkable(ctx.loc(room), tile.tx, tile.ty)) throw new Error(`${key}: choose a walkable tile.`);
      if (!piles.has(key)) piles.set(key, { room, at, goods: [] });
      piles.get(key)!.goods.push(change);
    }
    for (const [owner, account] of [...people, ...piles]) {
      const { goods } = account;
      // Credit a just-arrived payment before any same-instant spending, even across tracks.
      goods.sort((a, b) => a.t - b.t || Number(a.amount < 0) - Number(b.amount < 0));
      balances(goods, Infinity, owner, 'at' in account);
    }
  }

  function frame(state: FrameState) {
    const { t } = state;
    for (const a of state.actors) {
      const p = people.get(a.id)!;
      if (p.goods.length) a.inventory = balances(p.goods, t);
      const group = tagAt(p.groups, t);
      const mark = tagAt(p.marks, t);
      if (group) a.group = group;
      if (mark) {
        a.mark = mark;
        a.emote ??= mark;
      }
    }
    for (const { room, at, goods } of piles.values()) {
      if (room !== state.interior) continue;
      for (const [item, amount] of Object.entries(balances(goods, t))) {
        if (amount > 0) (state.resources ??= []).push({ ...at, item, amount });
      }
    }
    const endpoint = (e: Endpoint): Transfer['from'] => typeof e === 'string' ? e : { ...e.at };
    for (const f of flights) {
      if (t < f.start || t >= f.end || f.room !== state.interior) continue;
      const progress = (t - f.start) / HANDOFF;
      (state.transfers ??= []).push({ from: endpoint(f.from), to: endpoint(f.to), item: f.item, amount: f.amount, progress });
      for (const a of state.actors) {
        if (a.pose !== 'idle' || !ctx.art.characters[a.character]?.poses?.talk) continue;
        if ((a.id === f.from && progress < 0.5) || (a.id === f.to && progress >= 0.5)) {
          a.pose = 'talk';
          a.animTime = 0;
        }
      }
    }
  }
  return { actor, builder, settle, frame };
}
