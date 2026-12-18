# Teaching graphics

Pick one question a viewer should be able to answer at a glance.
For "who has the money?" put a counter over each wallet.
For "how fast is the news travelling?" plot the number of people who know at the end of each round.

## Counters and meters

Call these inside the callback of `scene`.
Each call takes zero seconds.
It replaces the previous readout of the same kind at that target, even if a different branch of `s.together` set it.
Use `null` to remove it.

```ts
s.counter('bakery.door', 5, { label: 'Waiting' });
s.meter(ana, 0.6, { label: 'Trust', slot: 'moss.2' });
s.wait(2);
s.counter('bakery.door', 4, { label: 'Waiting' });
s.meter(ana, null);
s.wait(2);
```

- A target can be a person, a named place or a tile like `[7, 9]`.
- A person takes their readouts along when they walk or change rooms.
- A place and its tile refer to the same spot. Tiles refer to the location the camera shows at the time of the call.
- `counter` accepts a finite number. Round it before displaying if you only need one or two decimals.
- `meter` takes a fraction from 0 to 1. Its bar can show trust, remaining supplies or progress. The scene author defines what the fraction means.
- `label` is optional and fits on one line. The accent `slot` defaults to `ochre.2`.
- Leave enough room above the target. An emote, readouts, a label and a speech bubble stack in that order. Neighbours' stacks can overlap.

A counter can follow [an inventory or a pile](interactions.md) automatically.
Bind it once with `{ item }` and it follows the actual quantity, including when you scrub backwards.

```ts
s.stock([8, 10], 'apple', 5);
s.counter([8, 10], { item: 'apple' }, { label: 'Left' });
s.counter(ana, { item: 'apple' }, { label: 'Picked' });
s.wait(1);
ana.take([8, 10], 'apple', 2);
s.wait(2);
```

A missing item counts as zero.
During a handoff, the item has left the sender and has yet to reach the recipient.
See [Market exchange](../scenes/market-exchange.ts) for a complete example.

## Charts

`s.chart(label, values, options)` takes a snapshot of a non-empty array of finite, non-negative numbers.
Each chart stays in its screen corner until another call replaces or clears that corner.
The plot spans the history provided, with one equally spaced sample per observation and the current value in the header.
Use the same interval for each sample.
For example, show a sale count every morning.

```ts
const sales: number[] = [];
for (const n of [1, 3, 5, 4]) {
  sales.push(n);
  s.chart('Sales', sales, { max: 8, corner: 'top-left', slot: 'teal.1' });
  s.wait(2);
}
s.chart('Sales', null, { corner: 'top-left' });
```

The axis starts at zero.
By default the top is the largest sample, or one for an all-zero history.
Pass a fixed positive `max` at least as large as every sample to compare two runs on the same scale.
The corners are `top-right` (default), `top-left`, `bottom-left` and `bottom-right`.
Bottom charts leave room for two caption lines.

## Networks and causal chains

Show who tells whom with concurrent links, or trace an influence one step at a time.

```ts
s.network([[ana, bo], [ana, mira]], { slot: 'teal.1', hold: 2 });
s.chain([mira, raj, lin], { slot: 'ochre.2' });
```

Both use the [link](scene-api.md) animation.
Each link grows for 0.6 seconds and stays for `hold` seconds (default 0.9).
A network takes the time of one link.
A chain takes that time per step, even inside `s.together`.
For several colours at once, call two networks in one `s.together`.
Use `s.focus` and `s.unfocus` to direct attention to a smaller group.
Use `ana.mark('idea')` to show who has learned the news and `ana.mark(null)` to clear the icon.

## Before and after

[Before and after](../scenes/before-and-after.ts) stages a scripted example with the same eight people twice.
On the left, Ana is the only messenger.
On the right, each person who knows the news tells one new person in the next round.

![Two rules for passing news](images/before-and-after.png)

`compare(leftScene, rightScene, options)` returns a regular scene that plays both films from time zero.
The browser player, still exporter and video exporter all render the same comparison.
For example, use the same camera and change the hour.

```ts
import { compare, scene } from 'simutown';
import { willowSquare } from 'simutown/towns';

const square = (timeOfDay: number) => scene({
  title: 'The fountain', town: willowSquare, timeOfDay,
}, (s) => {
  s.camera.cut('fountain.south', { zoom: 2 });
  s.wait(4);
});

export default compare(square(12), square(20), {
  title: 'When the lamps come on', left: 'Noon', right: 'Evening',
});
```

- `left` and `right` default to the two scene titles. The overall title defaults to the two titles separated by a slash.
- Each half keeps its own camera centre, zoom, town, art, text and overlays. Compose for about 15 tiles across at zoom 1, or 7 at zoom 2. Keep the action central and the captions short.
- The shorter film holds its final frame. If it fades to ink, that half stays dark. Match durations if both sides should fade together.
- Compare two individual scenes. Nested comparisons are unsupported.
- The scene's `town` field and the CLI's town summary describe the left side. For the individual frame data, see `frame(t).comparison.left.state` and `frame(t).comparison.right.state`. The top-level actor and bubble lists are empty.
- `pnpm simutown info before-and-after --beats` lists both tracks by time, with each beat marked Left or Right.
