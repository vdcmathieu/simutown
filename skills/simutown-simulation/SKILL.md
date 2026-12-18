---
name: simutown-simulation
description: Build a Simutown scene whose events a seeded, rule-based model decides - a queue, news or a cold spreading, a crowd choosing, a market settling - and render it as a pixel-town film. Use when someone asks to simulate, model or show what happens when rules and chance play out ("simulate a queue at the bakery", "show how a rumour spreads if each person tells one in three"), or to change, re-run or re-render such a scene. For a scripted story or conversation, use simutown-scene instead.
---

# A Simutown simulation

A simulation scene is one TypeScript file in `scenes/` with three parts: a **model** (plain, seeded code that returns a log of what happened), the **runs** (which seed and parameters to show, and the numbers the captions quote, averaged over many runs), and the **staging** (the log played as walks, doors, labels and captions).
The rules decide the outcome; the film only plays it, and the same seed always gives the same film.

## Where things are

- The guide: `docs/simulation.md`. Read it first, all of it: it explains each part, with excerpts from the worked example.
- The worked examples: `scenes/busy-bakery.ts`, a queue at the bakery on a quiet morning and on a busy one (people in one place: copy its structure, `simulate`, `averageWait`, `typicalSeed`, `stage`, then `cast` and `play`), and `scenes/cold-week.ts`, a cold passing among twelve people who move between six places each round (groups of tiles per place, time-lapse walks).
- Everything about scenes in general (places, the cast, pacing, stills): `docs/authoring.md` and `docs/scene-api.md`, and the `simutown-scene` skill.
- For transfers, groups and shared resources see `docs/interactions.md`. For counters, charts and comparisons see `docs/graphics.md`.

In the Simutown repository, run the CLI as `pnpm simutown` and read the docs in `docs/`.
In a project that installed simutown, run `npx simutown` (or `pnpm simutown`) and read the guides in `node_modules/simutown/docs/`; the worked examples are on GitHub at `vdcmathieu/simutown`, in `scenes/`.
With the simutown MCP server connected, `read_guide { topic: "simulation" }` returns the guide.

## The loop

1. **State the idea and the rules.**
   Write one sentence for what the viewer should learn ("a counter that is nearly always busy has a long queue"), then the rules that produce it, in plain words, with the parameters and their units.
   If there is room, choose a contrast: two runs that differ in one parameter. If the request names one scenario, show it, and give the contrast as one computed line.
2. **Write the model** at the top of `scenes/<kebab-name>.ts` and export it, with every helper you will want to print from the shell.
   All chance from `createRng(seed)` (from `simutown`), never `Math.random()` or the clock.
   No tiles, walks or film seconds in it, and no `node:*` imports.
3. **Check the model** from the shell before staging anything:

   ```bash
   pnpm tsx -e "import { simulate } from './scenes/<name>.ts'; console.log(simulate({ seed: 1 /* , ... */ }))"
   ```

   Compare against a known result if there is one, try the extremes, and look at how much runs differ between seeds.
   Print the average course over time: if it is all over in the first third, tune what the request leaves open until the change fills the film.
4. **Choose the runs by a rule**: the numbers in captions come from many runs, computed in the scene; the run shown is picked by a written rule (closest to the average, and fits the picture), never browsed for drama.
5. **Stage**: one constant for film seconds per model unit, a function from model places to tiles (find them with `describeTown`; only its first map and place list matter outside), a tile of their own for each person at a shared place, a pool of townsfolk with ids that name the run, walks scheduled to end at the model's events, and a staging pass that resolves what the film cannot do as fast as the model (a door, a walk) and reports the lag.
6. **Play** each run as one `s.together` with one `s.sequence` per actor and a `waitUntil(t0, t)` before each step, plus tracks for the counter label and the captions.
   Cast each run under a title card, and say the rules on screen before the run and the result after it.
7. **Build and look**, as for any scene: `pnpm simutown info <name> --beats`, then a still of every beat (`pnpm simutown still <name> -t <s> -o out/<name>-<s>.png`), opened with your image-reading tool.
   Also check that the picture agrees with the counter in several stills, and print the lag and the chosen seeds.
8. **Render** with `pnpm simutown render <name>`.
   In the Simutown repository, add the scene to the list in `test/scenes.test.ts` and run `pnpm check`.

## Pitfalls

- A number typed into a caption by hand. Compute it from the model and put it in with a template string.
- A run chosen because it looks good. The rule picks it; write the rule in a doc comment.
- Walking or doors in the model: its numbers would then depend on the staging.
- Walks longer than a round. Use `walkTo(target, { duration: 1.6 })` for a fixed 1.6-second travel phase, including a wait for people who stay put.
- Long labels on people in a crowd: they collide. Use one to three characters and explain them in a caption.
- A computed caption held for a fixed time: compute `hold` from its length (1 + characters / 15, at least 2).
- Too many people for the frame, or a time scale so fast that people overlap at a door. Shorten the window, slow the film, or cap the run to what fits, and say so in the rule.
- Actors created in plain view: they pop in. Create them under a title card, or hidden beyond the frame, and walk them in.
- Two copies of a character without an `id`, or one actor used by two runs.
- Steps out of time order inside `together`: give each actor exactly one `s.sequence`.
- Slow building: every run happens whenever the scene loads. Keep the runs under about 0.1 s in total.

## Done means

- The model is exported, checked from the shell, and deterministic.
- The captions' numbers are computed from many runs, and the shown runs are chosen by a written rule.
- The scene builds, its length is close to what was asked, and you have looked at a still of every beat, with the picture matching the counter.
- The film is rendered to `out/`, and in the Simutown repository `pnpm check` passes with the scene in `test/scenes.test.ts`.
- Your reply names the scene file, the film's path and duration, the rules and parameters, the seeds the rule chose, the staging lag, and the stills you looked at.
