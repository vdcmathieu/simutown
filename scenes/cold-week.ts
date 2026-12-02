/**
 * A cold goes round Willow Square: how fast a week of ordinary errands spreads it.
 *
 * This scene is a simulation, not a script: a small contagion model decides who is where on
 * every visit and who catches the cold. The film only plays what the model did.
 *
 * The model: twelve townsfolk, Ana with a cold at the start. Each day everyone makes three
 * visits, each to one of six places chosen at random (the cafe, the square, the library, the
 * benches, the fountain, the market). At the end of a visit, everyone without the cold who is at a place where
 * someone already had it catches it one time in four. A cold lasts the week.
 *
 * The parts, in order: the model (plain code, seeded), the runs (which week to show, chosen
 * by a rule, and the averages over many weeks), and the staging.
 */
import { createRng, findPath, scene } from 'simutown';
import type { ActorHandle } from 'simutown';
import { willowSquare } from 'simutown/towns';

// --- The model ------------------------------------------------------------------------------

/** What a run of the model depends on. */
export interface Params {
  seed: number;
  people: number;
  places: number;
  visitsPerDay: number;
  days: number;
  /** The chance that someone catches the cold from a visit to a place where someone has it. */
  chance: number;
}

/** What happened: where everyone was on each visit, and when each person caught the cold. */
export interface Week {
  /** `visits[round][person]` is the place the person was at on that visit. */
  visits: number[][];
  /** The visit on which each person caught it; -1 for someone who had it from the start, Infinity if never. */
  caught: number[];
}

/** Person 0 has the cold on the first morning; everyone else is well. */
export function simulate(p: Params): Week {
  const rng = createRng(p.seed);
  const rounds = p.days * p.visitsPerDay;
  const caught = Array.from({ length: p.people }, (_, i) => (i === 0 ? -1 : Infinity));
  const visits: number[][] = [];
  for (let r = 0; r < rounds; r++) {
    const at = Array.from({ length: p.people }, () => rng.int(p.places));
    visits.push(at);
    // someone who had it before this visit is infectious at it; anyone who catches it is not, until the next
    const infectious = new Set(at.filter((_, i) => caught[i]! < r));
    for (let i = 0; i < p.people; i++) {
      if (caught[i]! < Infinity || !infectious.has(at[i]!)) continue;
      if (rng.next() < p.chance) caught[i] = r;
    }
  }
  return { visits, caught };
}

/** How many have the cold once visit `round` is over. */
export const sickAfter = (w: Week, round: number) => w.caught.filter((c) => c <= round).length;

/** How many have it at the end of each day. */
export function curve(w: Week, p: Pick<Params, 'days' | 'visitsPerDay'>): number[] {
  return Array.from({ length: p.days }, (_, d) => sickAfter(w, (d + 1) * p.visitsPerDay - 1));
}

/** The average number with the cold at the end of each day, over many simulated weeks. */
export function averageCurve(p: Omit<Params, 'seed'>, weeks = 2000): number[] {
  const total = new Array<number>(p.days).fill(0);
  for (let seed = 1; seed <= weeks; seed++) {
    curve(simulate({ ...p, seed }), p).forEach((n, d) => (total[d]! += n));
  }
  return total.map((n) => n / weeks);
}

// --- The runs -------------------------------------------------------------------------------

const WEEK: Params = { seed: 1, people: 12, places: 6, visitsPerDay: 3, days: 7, chance: 0.25 };
/** The most people a place's patch of street can hold. */
const ROOM = 7;

/** True when nobody has to stand in a crowd of more than `ROOM` people. */
const fits = (w: Week) =>
  w.visits.every((at) => Array.from({ length: WEEK.places }, (_, k) => at.filter((a) => a === k).length).every((n) => n <= ROOM));

/**
 * The week to show: of the first 200 seeds, the one whose daily counts are closest (sum of
 * squares) to the average counts over all of them, and that fits the street. A rule, so the
 * film shows a typical week rather than a lucky or a dramatic one.
 */
export function typicalSeed(p: Omit<Params, 'seed'>, seeds = 200): number {
  const mean = averageCurve(p, seeds);
  let best = { seed: 0, score: Infinity };
  for (let seed = 1; seed <= seeds; seed++) {
    const w = simulate({ ...p, seed });
    if (!fits(w)) continue;
    const score = curve(w, p).reduce((sum, n, d) => sum + (n - mean[d]!) ** 2, 0);
    if (score < best.score) best = { seed, score };
  }
  return best.seed;
}

// --- The staging ----------------------------------------------------------------------------

/** One visit lasts this many seconds of film: a walk, then a moment when the cold passes. */
const ROUND = 2;
/** Everyone has arrived this many seconds into a visit. */
const ARRIVE = 1.6;

/** Each place is a patch of walkable street; a person stands on one tile of it. */
const T = (xs: number[], y: number): [number, number][] => xs.map((x) => [x, y]);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const PLACES: { name: string; tiles: [number, number][]; label: [number, number] }[] = [
  { name: 'Cafe', tiles: [...T(range(12, 16), 10), ...T(range(12, 14), 11)], label: [12, 9] },
  { name: 'Square', tiles: [...T(range(20, 24), 10), ...T(range(21, 23), 11)], label: [24, 9] },
  { name: 'Library', tiles: [...T(range(32, 35), 10), ...T(range(33, 35), 9)], label: [33, 8] },
  { name: 'Benches', tiles: [...T(range(14, 15), 15), ...T(range(15, 20), 16)], label: [14, 14] },
  { name: 'Fountain', tiles: [...T(range(22, 25), 15), ...T(range(24, 27), 16)], label: [26, 15] },
  { name: 'Market', tiles: [...T(range(26, 31), 14), ...T(range(31, 32), 15)], label: [28, 13] },
];
/** The wall of the street where the counter sits, in the picture. */
const COUNTER: [number, number] = [23, 8];
/** The cast: Ana first, she has the cold. Bo and Zara keep their shops. */
const CAST = ['ana', 'pia', 'emil', 'mira', 'otto', 'idris', 'kofi', 'lin', 'noor', 'raj', 'tomas', 'yuki'];

/**
 * Which tile each person stands on at each visit. Someone who stays at a place keeps their
 * tile; someone arriving takes the first free one.
 */
export function tiles(w: Week): number[][] {
  const out: number[][] = [];
  w.visits.forEach((at, r) => {
    const slot = new Array<number>(at.length).fill(-1);
    const used = PLACES.map(() => new Set<number>());
    at.forEach((place, i) => {
      if (r > 0 && w.visits[r - 1]![i] === place) {
        slot[i] = out[r - 1]![i]!;
        used[place]!.add(slot[i]!);
      }
    });
    at.forEach((place, i) => {
      if (slot[i]! >= 0) return;
      let k = 0;
      while (used[place]!.has(k)) k++;
      slot[i] = k;
      used[place]!.add(k);
    });
    out.push(slot);
  });
  return out;
}

const tileOf = (w: Week, slots: number[][], r: number, i: number): [number, number] =>
  PLACES[w.visits[r]![i]!]!.tiles[slots[r]![i]!]!;

/** Walking speed that covers a path in `seconds`, at least the usual one: a time-lapse. */
const speedFor = (from: [number, number], to: [number, number], seconds: number) => {
  const path = findPath(willowSquare, { tx: from[0], ty: from[1] }, { tx: to[0], ty: to[1] });
  return Math.max(2.5, ((path?.length ?? 2) - 1) / seconds);
};

/**
 * The most the film falls behind the model: how late anyone arrives at a visit, given the
 * speeds above. Zero unless a path is so short that the usual speed is already slow enough.
 */
export function lag(w: Week): number {
  const slots = tiles(w);
  let worst = 0;
  for (let r = 1; r < w.visits.length; r++) {
    for (let i = 0; i < CAST.length; i++) {
      const from = tileOf(w, slots, r - 1, i);
      const to = tileOf(w, slots, r, i);
      const path = findPath(willowSquare, { tx: from[0], ty: from[1] }, { tx: to[0], ty: to[1] });
      worst = Math.max(worst, ((path?.length ?? 2) - 1) / speedFor(from, to, ARRIVE) - ARRIVE);
    }
  }
  return worst;
}

export default scene({ title: 'A cold in Willow Square', town: willowSquare, timeOfDay: 11 }, (s) => {
  const waitUntil = (t0: number, t: number) => {
    if (t0 + t > s.now) s.wait(t0 + t - s.now);
  };
  /** A caption held as long as it takes to read: a second, plus a second per 15 characters. */
  const say = (text: string) => s.caption(text, { hold: Math.max(2, 1 + text.length / 15) + 0.2 });

  const seed = typicalSeed(WEEK);
  const week = simulate({ ...WEEK, seed });
  const slots = tiles(week);
  const rounds = week.visits.length;
  const mean = averageCurve(WEEK);
  const lastDay = mean[WEEK.days - 1]!;
  const lowChance = averageCurve({ ...WEEK, chance: 0.1 })[WEEK.days - 1]!;
  const n = WEEK.people;

  s.camera.cut([22, 12], { zoom: 1 });
  // the cast stands where the first visit puts them, under the title card
  const actors: ActorHandle[] = CAST.map((id, i) =>
    s.actor(id, { at: tileOf(week, slots, 0, i), facing: i % 2 ? 'left' : 'right' }),
  );
  s.title('A cold in Willow Square', `${WEEK.visitsPerDay} visits a day, one chance in four`, { hold: 1.5 });

  const dayLabel = (r: number) => `Day ${Math.floor(r / WEEK.visitsPerDay) + 1}: ${sickAfter(week, r)} of ${n} have a cold`;
  const t0 = s.now;

  s.together(() => {
    for (let i = 0; i < CAST.length; i++) {
      s.sequence(() => {
        const a = actors[i]!;
        if (week.caught[i] === -1) s.label(a, '!');
        for (let r = 0; r < rounds; r++) {
          const start = r * ROUND;
          if (r > 0) {
            waitUntil(t0, start);
            const from = tileOf(week, slots, r - 1, i);
            const to = tileOf(week, slots, r, i);
            if (from[0] !== to[0] || from[1] !== to[1]) a.walkTo(to, { speed: speedFor(from, to, ARRIVE) });
          }
          if (week.caught[i] === r) {
            // the cold passes from someone at this place who had it before this visit
            waitUntil(t0, start + ARRIVE);
            const from = week.visits[r]!.findIndex((place, j) => place === week.visits[r]![i] && week.caught[j]! < r);
            s.together(() => {
              s.link(actors[from]!, a, { hold: 0.1 });
              a.emote('sad', { hold: 0.7 });
              s.label(a, '!');
            });
          }
        }
      });
    }
    // the count, on the street wall, after each visit
    s.sequence(() => {
      for (let r = 0; r < rounds; r++) {
        waitUntil(t0, r * ROUND + ARRIVE);
        s.label(COUNTER, dayLabel(r));
      }
    });
    // the rules before the run, the result after it
    s.sequence(() => {
      say('Ana has a cold (!). Everyone visits three places a day.');
      say('Near someone with a cold, you catch it one time in four.');
    });
    s.wait(rounds * ROUND);
  });
  say(`After a week, ${lastDay.toFixed(1)} of ${n} have it on average. With one chance in ten: ${lowChance.toFixed(1)}.`);
  s.fadeOut(1);
});
