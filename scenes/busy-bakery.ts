/**
 * The busy bakery: why a queue explodes when the counter is nearly always busy.
 *
 * This scene is a simulation, not a script: a small queueing model decides who arrives
 * when, how long each customer takes, and so how long the line gets. The film only plays
 * what the model did. Same seed, same morning, same film.
 *
 * The model: customers arrive at random, on average `perHour` an hour, and Bo serves one at
 * a time, each taking two minutes on average (both exponential, as in the textbook M/M/1
 * queue). On a quiet morning the bakery is busy 6 minutes in 10; on Saturday, 9 in 10.
 * Half as many customers again, and the wait grows six-fold.
 *
 * The parts, in order: the model (plain code, seeded), the runs (which morning to show,
 * chosen by a rule, and the averages over many mornings), and the staging (the log turned
 * into walks, doors and captions).
 */
import { createRng, scene } from 'simutown';
import type { ActorHandle } from 'simutown';
import { willowSquare } from 'simutown/towns';

// --- The model ------------------------------------------------------------------------------

/** What a run of the model depends on. Times are in minutes. */
export interface Params {
  seed: number;
  /** Customers an hour, on average. */
  perHour: number;
  /** Minutes Bo takes per customer, on average. */
  serviceMinutes: number;
  /** How long the run lasts, after the warm-up. */
  minutes: number;
  /** Minutes run before the window starts, so the line has formed as it would by then. */
  warmup: number;
}

/** One customer's morning: when they join the line, go in to the counter, and leave. Minutes from the window's start. */
export interface Customer {
  arrive: number;
  start: number;
  leave: number;
}

/** A draw from an exponential distribution with this mean. */
const exponential = (rng: { next(): number }, mean: number) => -Math.log(1 - rng.next()) * mean;

/**
 * Run the bakery: customers arrive at random and are served one at a time, first come first
 * served. Returns everyone who is still there, or arrives, during the window `[0, minutes]`.
 */
export function simulate(p: Params): Customer[] {
  const rng = createRng(p.seed);
  const out: Customer[] = [];
  let t = -p.warmup;
  let free = -p.warmup; // when Bo is next free
  for (;;) {
    t += exponential(rng, 60 / p.perHour);
    if (t > p.minutes) break;
    const start = Math.max(t, free);
    const leave = start + exponential(rng, p.serviceMinutes);
    free = leave;
    if (leave > 0) out.push({ arrive: t, start, leave });
  }
  return out;
}

/** The average wait in line, in minutes, over many simulated mornings. */
export function averageWait(p: Omit<Params, 'seed'>, mornings = 2000): number {
  let total = 0;
  let n = 0;
  for (let seed = 1; seed <= mornings; seed++) {
    for (const c of simulate({ ...p, seed })) {
      if (c.arrive < 0) continue; // count each customer once, in the window they arrived in
      total += c.start - c.arrive;
      n++;
    }
  }
  return total / n;
}

/** How long the line is, on average over the window: the time-average of the number waiting. */
export function averageLine(customers: Customer[], minutes: number): number {
  let area = 0;
  for (const c of customers) area += Math.max(0, Math.min(c.start, minutes) - Math.max(c.arrive, 0));
  return area / minutes;
}

/** The longest the line gets during the window: it is longest just as someone joins it. */
export function longestLine(customers: Customer[], minutes: number): number {
  let most = 0;
  for (const c of customers) {
    const t = Math.max(0, c.arrive);
    if (t <= minutes) most = Math.max(most, customers.filter((d) => d.arrive <= t && d.start > t).length);
  }
  return most;
}

// --- The runs -------------------------------------------------------------------------------

/** Twenty minutes of each morning are shown, after ten hours of warm-up so the line has formed. */
const WINDOW = 20;
const QUIET = { perHour: 18, serviceMinutes: 2, minutes: WINDOW, warmup: 600 };
const SATURDAY = { ...QUIET, perHour: 27 };
/** The most people the line can hold and still fit in the picture. */
const ROOM_IN_LINE = 12;

/**
 * The morning to show: of the first 200 seeds, the one whose line is closest to the average
 * line over all of them, and that fits in the picture. A rule, so the film shows a typical
 * morning rather than a lucky or a dramatic one.
 */
export function typicalSeed(p: Omit<Params, 'seed'>, seeds = 200): number {
  const runs = Array.from({ length: seeds }, (_, i) => {
    const c = simulate({ ...p, seed: i + 1 });
    return { seed: i + 1, line: averageLine(c, p.minutes), longest: longestLine(c, p.minutes) };
  });
  const mean = runs.reduce((sum, r) => sum + r.line, 0) / runs.length;
  const fits = runs.filter((r) => r.longest <= ROOM_IN_LINE);
  fits.sort((a, b) => Math.abs(a.line - mean) - Math.abs(b.line - mean) || a.seed - b.seed);
  return fits[0]!.seed;
}

// --- The staging ----------------------------------------------------------------------------

/** One minute of the model lasts this many seconds of film. */
const SECONDS_PER_MINUTE = 1;
/** Seconds the head of the line takes to step up to the door and go through it. */
const GOING_IN = 0.8;

/** A customer as the film shows them, in seconds from the start of the morning. */
export interface Staged {
  /** When they join the end of the line. */
  arrive: number;
  /** When they step up to the door to go in. */
  goIn: number;
}

/**
 * The film's times for the customers who go in, or wait, during the window: the model's times
 * scaled to film seconds, except that the door takes one person at a time. When Bo is quicker
 * than the door, the next customer waits a moment longer at the head of the line. `lag` is
 * the most the film falls behind the model, in seconds.
 */
export function stage(customers: Customer[]): { staged: Staged[]; lag: number } {
  const staged: Staged[] = [];
  let doorFree = 0;
  let lag = 0;
  for (const c of customers) {
    if (c.start < 0) continue; // at the counter when the film starts: inside, never seen
    const goIn = Math.max(c.start * SECONDS_PER_MINUTE, doorFree);
    doorFree = goIn + GOING_IN;
    lag = Math.max(lag, goIn - c.start * SECONDS_PER_MINUTE);
    staged.push({ arrive: c.arrive * SECONDS_PER_MINUTE, goIn });
  }
  return { staged, lag };
}

/** The camera: the bakery on the left, the High Street running off to the right. */
const STREET: [number, number] = [12, 9];
/** Where the length of the line shows: over the bakery's door. */
const COUNTER: [number, number] = [7, 8];
/** The head of the line waits just below the bakery's door; the line runs right along the street. */
const slot = (k: number): [number, number] => [7 + k, 10];
/** Customers walk in from beyond the right of the picture. */
const FROM_RIGHT = 22;
const WALK = 2.5; // tiles a second
/** Everyone but the baker queues. */
const CUSTOMERS = ['ana', 'tomas', 'mira', 'yuki', 'kofi', 'lin', 'otto', 'raj', 'zara', 'emil', 'noor', 'idris', 'pia'];

/** A customer in the film: their times, their place in the line when they join it, and their handle. */
interface Cast extends Staged {
  ahead: Staged[];
  actor: ActorHandle;
}

export default scene({ title: 'The busy bakery', town: willowSquare, timeOfDay: 9 }, (s) => {
  /** A track that starts `delay` seconds into the surrounding `together`. */
  const after = (delay: number, fn: () => void) =>
    s.sequence(() => {
      s.wait(delay);
      fn();
    });
  /** Wait until `t` seconds after `t0`, if that is still ahead: a late step starts at once. */
  const waitUntil = (t0: number, t: number) => {
    if (t0 + t > s.now) s.wait(t0 + t - s.now);
  };

  /**
   * Put one morning's customers in place, for a title card to cover: those already in line at
   * their places, the rest out of sight down the street, or on their way if they join the
   * line in the first few seconds. `run` names them, so two mornings never share an actor.
   */
  const cast = (run: string, staged: Staged[]): Cast[] =>
    staged.map((c, i) => {
      // the people ahead of c in the line, when c joins it or when the film starts
      const ahead = staged.filter((d) => d.arrive < c.arrive && d.goIn > Math.max(0, c.arrive));
      const end = slot(ahead.length);
      const from = Math.min(FROM_RIGHT, end[0] + Math.floor(Math.max(0, c.arrive) * WALK));
      const at: [number, number] = c.arrive < 0 ? end : [from, end[1]];
      const id = `${run}-${i}`;
      const actor = s.actor(CUSTOMERS[i % CUSTOMERS.length]!, { id, at, facing: 'left', hidden: from === FROM_RIGHT });
      return { ...c, ahead, actor };
    });

  /** Play one morning: every customer is a track of their own, each step at its film time. */
  const play = (customers: Cast[], seconds: number, captions: [number, string, number?][]) => {
    const t0 = s.now;
    s.together(() => {
      for (const c of customers) {
        s.sequence(() => {
          const end = slot(c.ahead.length);
          if (c.arrive >= 0) {
            // the model has no walking: set off so as to reach the line as the model says they join it
            const from = Math.min(FROM_RIGHT, end[0] + Math.floor(c.arrive * WALK));
            waitUntil(t0, c.arrive - (from - end[0]) / WALK);
            c.actor.show();
            c.actor.walkTo(end);
            c.actor.face('left');
          }
          // step up each time someone ahead goes in
          c.ahead.forEach((d, k) => {
            if (d.goIn > seconds) return;
            waitUntil(t0, d.goIn);
            c.actor.walkTo(slot(c.ahead.length - k - 1));
            c.actor.face('left');
          });
          if (c.goIn <= seconds) {
            waitUntil(t0, c.goIn);
            c.actor.enter('bakery');
          }
        });
      }
      // the length of the line, over the bakery's door, whenever it changes
      s.sequence(() => {
        const changes = customers.flatMap((c) => [c.arrive, c.goIn]).filter((t) => t >= 0 && t <= seconds);
        for (const t of [0, ...changes.sort((a, b) => a - b)]) {
          waitUntil(t0, t);
          const n = customers.filter((c) => c.arrive <= t && c.goIn > t).length;
          s.label(COUNTER, `${n} waiting`);
        }
      });
      for (const [t, text, hold] of captions) {
        s.sequence(() => {
          waitUntil(t0, t);
          s.caption(text, hold === undefined ? {} : { hold });
        });
      }
      s.wait(seconds);
    });
  };

  const seconds = WINDOW * SECONDS_PER_MINUTE;
  const quietWait = Math.round(averageWait(QUIET));
  const saturdayWait = Math.round(averageWait(SATURDAY));
  const busy = (p: typeof QUIET) => (p.perHour * p.serviceMinutes) / 6;

  // --- A quiet morning --------------------------------------------------------------------
  s.camera.cut(STREET, { zoom: 2 });
  const quiet = cast('quiet', stage(simulate({ ...QUIET, seed: typicalSeed(QUIET) })).staged);
  s.title('The busy bakery', 'Why queues explode');
  play(quiet, seconds, [
    [0, `A quiet morning: about ${QUIET.perHour} customers an hour, at random.`, 5],
    [6, `Bo serves one at a time, ${QUIET.serviceMinutes} minutes each, give or take.`, 5],
    [14, `He is busy ${busy(QUIET)} minutes in 10. The average wait: ${quietWait} minutes.`],
  ]);

  // --- Saturday ---------------------------------------------------------------------------
  s.clearCaption();
  let saturday: Cast[] = [];
  s.together(() => {
    s.title('Saturday', `${SATURDAY.perHour} customers an hour: half as many again`);
    // behind the title card, the quiet morning's last customers go and Saturday's line forms
    after(0.6, () => {
      s.unlabel(COUNTER);
      for (const c of quiet) c.actor.hide();
      saturday = cast('saturday', stage(simulate({ ...SATURDAY, seed: typicalSeed(SATURDAY) })).staged);
    });
  });
  play(saturday, seconds, [
    [0, `Same bakery, same Bo. Busy ${busy(SATURDAY)} minutes in 10.`, 5],
    [12, `The average wait: ${saturdayWait} minutes.`],
  ]);
  s.caption(`Half as many customers again, ${Math.round(saturdayWait / quietWait)} times the wait.`, { hold: 4.5 });
  s.fadeOut(1);
});
