# Villager interactions

In [Market exchange](../scenes/market-exchange.ts), Ana spends three coins and Bo earns them.
Give each actor a starting inventory, then name who gets what.

```ts
const bo = s.actor('bo', { at: [7, 10], facing: 'right', inventory: { bread: 1 } });
const ana = s.actor('ana', { at: [10, 10], facing: 'left', inventory: { coin: 5 } });
s.camera.cut([8, 9], { zoom: 2 });
s.counter(ana, { item: 'coin' }, { label: 'Coins' });
s.counter(bo, { item: 'coin' }, { label: 'Coins' });
ana.give(bo, 'coin', 3);
bo.give(ana, 'bread');
s.caption(`Ana has ${ana.count('coin')} coins left.`, { hold: 3 });
```

## Inventories and piles

The six item names are `coin`, `bread`, `apple`, `fish`, `letter` and `wood`.
Amounts are whole units.
An absent item has a balance of zero.

| Call | Effect | Seconds |
| --- | --- | --- |
| `a.count(item)` | Number on hand at the script clock | 0 |
| `a.give(b, item, amount)` | Send to another actor | 0.8 |
| `s.stock(at, item, amount)` | Set the amount on a walkable tile, zero to remove it | 0 |
| `a.take(at, item, amount)` | Take from a pile | 0.8 |
| `a.drop(at, item, amount)` | Add to a pile, creating one if needed | 0.8 |
| `a.work(seconds)` | Repeat a working gesture, leaving production rules to the script | 1.5 by default |

For instance, have Bo work, set out three loaves, then put one in his inventory.

```ts
bo.work(2);
s.stock([6, 10], 'bread', 3);
s.wait(1);
bo.take([6, 10], 'bread');
```

Give, take and drop default to one unit and require a positive amount.
The item leaves at the start and arrives at the end.
The scene checks balances in time order after all parallel tracks are scheduled, crediting arrivals before new spending at the same instant.
Overdrawing an inventory or a pile is an error.
A call to `count` sees only instructions already scripted.
Use a [counter](graphics.md) bound to an item to track later changes automatically.

Both participants must stay visible in the same location for the whole exchange.
Walk them into position first and turn them towards each other.
Two or three tiles apart at zoom 2 leaves room for the item.
One to three overlapping icons suggest quantity, even for a larger amount.
Use separate tiles for different goods.
A pile sits below walkers and does not change pathfinding.
Pass a named place or a tile as `at`.
Tiles for `stock` use the camera's location, while tiles for `take` and `drop` use the actor's location.
Use a qualified place such as `bakery:customer` to stock a room before cutting to it.

## Groups and marks

```ts
ana.join('neighbours');
bo.join('neighbours');
ana.mark('idea');
s.network([[ana, bo]]);
bo.mark('idea');
s.wait(1);
ana.mark(null);
bo.join(null);
```

An actor belongs to at most one group.
Calling `join` again changes it, and `join(null)` leaves it.
`s.members(name)` returns the members at the script clock in casting order, using the instructions scripted so far.
A group is a way to select people for an action.
Use `s.network` for visible relationships.
A mark is a persistent status using any emote name.
A temporary emote takes its place until it ends.
`mark(null)` clears the mark.
Joining, marking and looking up members take no time.

## Moving together

```ts
s.queueAt([7, 10], [bo, ana], { direction: 'right' });
ana.follow(bo, [4, 10]);
s.gatherAt([8, 10], [ana, bo]);
```

`queueAt` lines people up from the first slot in array order, one tile apart.
The direction points from the head towards the tail, defaulting to `right`.
People face the front of the line.
Choose a clear strip of street and call it again with the remaining actors to advance the line.
`gatherAt` leaves the central tile free and sends each villager to a different nearby walkable tile facing the centre.
The two calls move everyone at once and end with the last arrival.
As with ordinary walks, the town's solid tiles block paths but other people do not.
Check stills for crossings.

`ana.follow(bo, destination)` sends Bo to the destination and Ana along his path, stopping on his penultimate tile.
For an even gap, start Ana one step behind Bo, clear of his first step.
All three calls take a place or tile in the actors' location and an optional final options object with `speed` in tiles per second.
