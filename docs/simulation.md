# Simulations: let rules decide

Most scenes are scripted: the author decides who walks where and who tells whom.
A simulation scene hands that decision to a model.
You write the rules and the chance, a seeded run of the model produces a log of what happened, and the film plays the log.
The same seed always gives the same run, so the film stays deterministic.

Use a simulation when the point of the scene is an outcome that comes out of rules: a queue that explodes, news or a cold that spreads, a crowd that picks a stall, prices that settle.
The viewer can then trust the numbers on screen, because the model computed them.
For a single conversation or a story with a plot, script it instead: see [Writing a scene](authoring.md).

The worked example is [`scenes/busy-bakery.ts`](../scenes/busy-bakery.ts).
Customers arrive at random and Bo serves them one at a time.
On a quiet morning he is busy 6 minutes in 10 and the wait is 3 minutes.
On Saturday, with half as many customers again, he is busy 9 minutes in 10 and the wait is 17 minutes.
Every number in its captions, and every person in its line, comes from the model.
A second example, [`scenes/cold-week.ts`](../scenes/cold-week.ts), shows the other common shape: twelve people moving between six places, and a cold passing between those who meet.

## The shape of a simulation scene

One file, in three parts, in this order:

1. **The model**: plain functions that take parameters and a seed and return a log. No scene calls, no tiles, no film seconds.
2. **The runs**: which parameters and which seed the film shows, and the numbers the captions quote, computed from many runs.
3. **The staging**: the log turned into film times, tiles and townsfolk, and played with the scene API.

Export the model's functions from the scene file next to the default export: `simulate`, the averages, the rule that picks the run, the staging pass, and anything else you want to print from the shell.
That lets you run and test the model on its own, and the gallery and the CLI still find the scene.

## 1. Write the model

Decide the state, the rules and the unit of time (minutes, hours, rounds), then write one function that runs it:

```ts
// scenes/busy-bakery.ts (excerpt)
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
```

- All chance comes from `createRng(seed)`, exported by `simutown`. Never use `Math.random()` or the clock: the film must be the same on every machine.
- Return plain data: a record per person (`{ arrive, start, leave }`) or a list of events (`{ t, who, what }`), whichever the staging reads more easily.
- Leave walking, doors and camera out of the model. They belong to the film, and they would make the model's numbers depend on the staging.
- If the process has a steady state, as a queue does, run a warm-up before the window you show, so the film does not start from an empty town.
- Keep it browser-safe: the gallery runs the scene in a browser, so the model cannot import `node:*`.
- Keep it small. A few dozen lines are enough for most ideas; a model nobody can read cannot be trusted either.

## 2. Check the model before you film it

Run it from the shell and print what it does:

```bash
pnpm tsx -e "import { simulate } from './scenes/busy-bakery.ts'; console.log(simulate({ seed: 1, perHour: 27, serviceMinutes: 2, minutes: 20, warmup: 600 }))"
```

(In a project that installed simutown, use `npx tsx`, or `node` on a `.mts` file.)

- Compare with a known result where one exists. The bakery is the textbook M/M/1 queue, whose average wait is 3 minutes at 18 customers an hour and 18 at 27; the model gives 2.9 and 17.2.
- Try the extremes: no customers, an instant baker, nobody infectious. The model should do the obvious thing.
- Look at several seeds. If runs differ wildly, as a busy queue's do, the choice of run below matters.
- Print the average course of a run over time, and check that it still moves for most of the film. A cold that has reached everyone by the third day of a seven-day film leaves half the film with nothing to show. Where the request leaves room, tune what it leaves open (the number of places, people or rounds) until the interesting part fills the runtime, and say what you chose.

## 3. Choose the run honestly

A film shows one run, and one run can be lucky.
So:

- **Quote numbers from many runs, never from the one shown.** The bakery's `averageWait` runs 2000 mornings. Compute such numbers in the scene and put them into the captions with a template string. Never type a number in by hand.
- **Pick the run shown by a rule, and write the rule down.** The bakery's `typicalSeed` takes, of the first 200 seeds, the one whose line is closest to the average line, among those that fit in the picture. Do not browse seeds for the most dramatic one. If you do show an extreme run on purpose, say so on screen.
- **Contrast two runs that differ in one parameter** when there is room. It is the clearest way to show what a rule does: 18 against 27 customers an hour, with everything else the same. When the request names a single scenario, show that run, and give the contrast as one computed line instead ("with one chance in ten: 7.2 of 12").

The scene builds whenever it is loaded (by the gallery, the CLI and the tests), and every run happens then.
Keep the total under about a tenth of a second: the bakery's runs take 50 ms.

## 4. Stage the log

The model speaks in its own units.
The staging maps them onto the film, with one decision for each:

- **Time**: one constant, such as `SECONDS_PER_MINUTE = 1`, and a window of model time to show (20 minutes of each morning).
- **Space**: a function from the model's places to tiles. The bakery's line is `slot(k) = [7 + k, 10]`, running right from below the door. Find the tiles with `describeTown`, and keep them walkable and in frame. For places outside you need only the first map and the place list it prints; the rooms come after them.
- **Groups**: when several people share a place, give the place a list of free tiles, and give each person a tile of their own for each round: someone who stays keeps theirs, someone arriving takes the first free one (`tiles()` in `cold-week.ts`). Street and square tiles work best. Avoid tiles under a tree's canopy or behind a roof, which hide people, and check every place in a still.
- **People**: a pool of townsfolk, leaving out anyone who has a part of their own (Bo serves, so he does not queue). Give every actor an id that names the run, `${run}-${i}`, so a second copy of a character is allowed and two runs never share an actor.
- **Movement**: the model has no walking, so schedule each walk to *end* when the model's event happens. Someone who must set off before the window starts begins part of the way along.
- **Long walks**. When everyone crosses the town each round, use `actor.walkTo(target, { duration: 1.6 })` for a 1.6-second travel phase, whatever the path length.
  Actors already at their destination wait for the full travel phase.
  Use `speed` instead when walking speed is fixed and people should arrive at different times.
  Tell the viewer when you speed up time.

For a market model, stage the log with [item transfers](interactions.md) and attach [counters](graphics.md) to the traders' inventories.
Keep the model's accounting independent so you can compare it against what changes hands in the film.

The film also cannot always keep up with the model.
In the bakery, going through the door takes 0.8 s, but Bo sometimes serves a customer in less.
Resolve such conflicts in a staging pass that turns the model's times into film times, and have it report how far the film falls behind:

```ts
// scenes/busy-bakery.ts (excerpt)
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
```

Keep the lag to a second or two (the bakery's is at most 2.1 s), or slow the film down.
Everything on screen follows the staged times, the counter included, so that the picture and the numbers agree.

## 5. Play it

Play a run as one `s.together` with a track per person.
Each track waits until the film time of its next event, then acts:

```ts
// scenes/busy-bakery.ts (excerpt)
  const waitUntil = (t0: number, t: number) => {
    if (t0 + t > s.now) s.wait(t0 + t - s.now);
  };
```

```ts
// scenes/busy-bakery.ts (excerpt)
          // step up each time someone ahead goes in
          c.ahead.forEach((d, k) => {
            if (d.goIn > seconds) return;
            waitUntil(t0, d.goIn);
            c.actor.walkTo(slot(c.ahead.length - k - 1));
            c.actor.face('left');
          });
```

- One `s.sequence` per actor, so each actor's calls come in time order, which `together` requires.
- `waitUntil` never waits backwards: a step that is late, because a walk took longer than the model allowed, starts at once.
- The counter and the captions are tracks of their own in the same `together`, and an `s.wait(seconds)` track fixes the run's length.
- Create a run's actors while something covers the picture: before the opening title, or under the title card between two runs. Hide the last run's people there too. Nobody should pop in or out in plain view; they walk in from beyond the frame or go through a door.

## 6. Make it readable

- **Say the rules on screen** before the run, in a caption: "about 18 customers an hour, at random", "Bo serves one at a time". The viewer must know that rules, not the author, decide.
- **Show the state as a number.** Nobody can count a moving line. A label that updates whenever the state changes (`5 waiting` over the door) does the counting for them.
- **Mark each person's state briefly.** `s.label(actor, text)` stays on them until `s.unlabel(actor)`. When five or more people share a place, longer labels collide: use one to three characters (`!` for a cold) and explain the mark in the first caption.
- **Hold each caption long enough to read**: a second, plus a second per 15 characters. A computed caption has a length you do not know in advance, so compute its `hold` from the text.
- **Say the result after the run**, with the number from many runs.
- **Keep one camera on the action.** A run that happens in one place gets one still shot, at zoom 2 when it fits (15 tiles across). A model spread over the town needs zoom 1, or cuts between places at the moments the model marks as important.
- **Keep the cast to what the frame can hold.** Fit the window and the time scale to that: at most a dozen or so people at once.

## 7. Check it

Check it as you would any scene ([Check stills](authoring.md#5-check-stills)), and also check that the film tells the truth about the model:

- `pnpm simutown info <name> --beats` lists every step with its film time; compare a few against the log.
- Look at stills at several moments of each run, and count: does the picture agree with the counter?
- Print the lag of the staging and the seed the rule picked.
- In the Simutown repository, add the scene to the list in `test/scenes.test.ts`: it checks every frame for people on solid tiles, people popping in or out, two people on one spot, and captions too short to read.

## Other models

The same three parts fit most ideas.
Some starting points:

- **Spread** (news, a cold, a habit): people move between a few places on a schedule, and when someone who has it meets someone who does not, it passes with a chance `p`. Log where everyone is each round and when each person caught it. Stage the places as groups of tiles, play each round as everyone walking to their place, then the passings as `s.link` and a short mark, and count `n of N` in a label. `scenes/cold-week.ts` is this pattern, whole.
- **Choices** (which stall, which bench, which path): each person picks by a rule from what they see. Log the picks; show the totals as labels at the places.
- **Markets** (offers and prices): rounds of offers between buyers and sellers. Log the offers; show a few as short speech bubbles and the rest as a running price label.
