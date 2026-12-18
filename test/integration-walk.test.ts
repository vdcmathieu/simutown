import { describe, expect, it } from 'vitest';
import { scene } from '../src/scene';
import { willowSquare } from '../src/towns';
import { tileCenter } from '../src/world';

const options = { title: 'Delivery', town: willowSquare };

describe('walking to a deadline', () => {
  it('takes the same route around obstacles and ends precisely at the next beat', () => {
    const walk = (opts: { duration?: number; speed?: number }) => scene(options, (s) => {
      const ana = s.actor('ana', { at: 'bakery.door' });
      ana.walkTo('cafe.door', opts);
      ana.say('Here.');
    });
    // Down, seven tiles east along the street, then up, avoiding the crates.
    const timed = walk({ duration: 1.8 });
    const fast = walk({ speed: 5 });
    expect(timed.beats![1]).toMatchObject({ start: 0, end: 1.8, what: 'walks to cafe.door' });
    expect(timed.beats![2]!.start).toBe(1.8);
    for (const t of [0.3, 0.8, 1.2]) expect(timed.frame(t)).toEqual(fast.frame(t));
    expect(timed.frame(1.8).actors[0]).toMatchObject(tileCenter(14, 9));
  });

  it('can walk slowly and wait in place, even in a parallel group', () => {
    const sc = scene(options, (s) => {
      const a = s.actor('ana', { at: [2, 10] });
      const b = s.actor('bo', { at: [4, 10] });
      s.together(() => {
        a.walkTo(b, { duration: 2 });
        b.walkTo([4, 10], { duration: 1.5 });
      });
    });
    expect(sc.duration).toBe(2);
    expect(sc.frame(1).actors[0]).toMatchObject({ x: tileCenter(2, 10).x + 8, pose: 'walk' });
    expect(sc.frame(1).actors[1]).toMatchObject({ ...tileCenter(4, 10), pose: 'idle' });
    expect(sc.frame(2).actors[0]).toMatchObject({ ...tileCenter(3, 10), dir: 'right' });
  });

  it('rejects both options together and invalid durations', () => {
    const walk = (opts: { speed?: number; duration?: number }) => () => scene(options, (s) => {
      s.actor('ana', { at: [2, 10] }).walkTo('bakery.door', opts);
    });
    expect(walk({ speed: 3, duration: 2 })).toThrow(/either speed .* or duration/);
    for (const duration of [0, -1, NaN, Infinity]) expect(walk({ duration })).toThrow(/duration must be a number of seconds > 0/);
  });
});
