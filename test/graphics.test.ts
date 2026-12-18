import { describe, expect, it } from 'vitest';
import demo from '../scenes/before-and-after';
import { compare, createRenderer, renderFrame, scene, Surface, willowSquare } from '../src';
import { colorOf, kitArt, kitTown, pixel } from '../tools/render-testkit';

const square = { title: 'The square', town: willowSquare };

describe('readouts', () => {
  it('settles parallel writes and clears by film time and tile, independently per kind', () => {
    const sc = scene(square, s => {
      s.counter('bakery.door', 1);
      s.meter('bakery.door', 0.3);
      s.together(() => {
        s.sequence(() => { s.wait(2); s.counter('bakery.door', null); });
        s.sequence(() => { s.wait(1); s.counter([7, 9], 2); });
      });
      s.meter([7, 9], null);
      s.wait(1);
    });
    expect(sc.frame(2).graphics).toBeUndefined();
    expect(sc.frame(1).graphics).toMatchObject([{ kind: 'meter', value: 0.3 }, { kind: 'counter', value: 2 }]);
    expect(sc.frame(0).graphics).toMatchObject([{ value: 1 }, { value: 0.3 }]);
    expect(sc.duration).toBe(3);
  });

  it('binds to wallets and stock, including while goods are in transit', () => {
    const sc = scene(square, s => {
      const ana = s.actor('ana', { at: [8, 10] });
      s.stock([7, 10], 'apple', 2);
      s.counter([7, 10], { item: 'apple' });
      s.counter(ana, { item: 'apple' });
      s.wait(1);
      ana.take([7, 10], 'apple', 2);
      s.wait(1);
    });
    expect(sc.frame(2).graphics).toMatchObject([{ value: 0 }, { actor: 'ana', value: 2 }]);
    expect(sc.frame(1.2).graphics).toMatchObject([{ value: 0 }, { value: 0 }]);
    expect(sc.frame(0).graphics).toMatchObject([{ value: 2 }, { value: 0 }]);
  });

  it('follows camera cuts scheduled in another track and hides readouts in other rooms', () => {
    const sc = scene(square, s => {
      const ana = s.actor('ana', { at: 'bakery.door' });
      s.meter(ana, 0.2, { label: 'Trust' });
      s.together(() => {
        s.sequence(() => { s.wait(1); s.counter([3, 3], 8); });
        s.sequence(() => { s.wait(0.5); s.camera.inside('bakery'); });
      });
      s.wait(1);
      s.camera.outside();
    });
    expect(sc.frame(1).graphics).toMatchObject([{ kind: 'counter', value: 8 }]);
    expect(sc.frame(2).graphics).toMatchObject([{ actor: 'ana', label: 'Trust' }]);
  });

  it('copies histories, scales all-zero values and replaces only the named corner', () => {
    const sc = scene(square, s => {
      const past = [0];
      s.chart('Sold', past);
      s.chart('Orders', [4, 5], { corner: 'bottom-left' });
      s.wait(1);
      past.push(8);
      s.chart('Sold', past, { max: 10 });
      s.wait(1);
      s.chart('Sold', null);
    });
    const first = sc.frame(0).graphics![0]!;
    if (first.kind !== 'chart') throw new Error('Expected chart');
    expect(first.values).toEqual([0]);
    first.values.push(99);
    expect(sc.frame(0).graphics![0]).toMatchObject({ values: [0], max: 1 });
    expect(sc.frame(1).graphics![1]).toMatchObject({ values: [0, 8], max: 10 });
    expect(sc.frame(2).graphics).toMatchObject([{ label: 'Orders' }]);
  });

  it('rejects invalid values, bad anchors and unknown options while building', () => {
    expect(() => scene(square, s => s.counter('bakery.door', NaN))).toThrow(/finite/);
    expect(() => scene(square, s => s.meter('bakery.door', 2))).toThrow(/fraction/);
    expect(() => scene(square, s => s.chart('Orders', [-1]))).toThrow(/non-negative/);
    expect(() => scene(square, s => s.chart('Orders', [9], { max: 8 }))).toThrow(/highest/);
    expect(() => scene(square, s => s.chart('Orders', []))).toThrow(/non-empty/);
    expect(() => scene(square, s => s.meter('bakery.dor', 0.5))).toThrow(/bakery.door/);
    expect(() => scene(square, s => s.chart('Orders', [9], { corner: 'bad' as never }))).toThrow(/top-left/);
    expect(() => scene(square, s => s.chart('Orders', [9], { slot: 'bad' as never }))).toThrow(/ochre.2/);
    expect(() => scene(square, s => s.counter('bakery.door', { item: 'bad' as never }))).toThrow(/coin/);
  });

  it('draws a half-filled meter in the chosen colour and keeps the counter above it', () => {
    const sc = scene(square, s => {
      s.camera.cut([15, 10]);
      s.meter([15, 10], 0.5, { slot: 'plum.1' });
      s.counter([15, 10], 3, { slot: 'rose.1' });
      s.wait(1);
    });
    const image = renderFrame(sc, 0.5);
    expect(pixel(image, 230, 118)).toEqual(colorOf('plum.1'));
    expect(pixel(image, 250, 118)).toEqual(colorOf('steel.4'));
    expect(pixel(image, 234, 103)).toEqual(colorOf('rose.1'));
  });

  it('makes a network concurrent and a chain sequential inside a concurrent group', () => {
    const sc = scene(square, s => {
      const a = s.actor('ana', { at: [7, 10] });
      const b = s.actor('bo', { at: [9, 10] });
      const c = s.actor('lin', { at: [11, 10] });
      s.network([[a, b], [a, c]], { slot: 'teal.1' });
      s.together(() => s.chain([a, b, c]));
    });
    expect(sc.frame(1).annotations).toMatchObject([{ from: 'ana', to: 'bo', slot: 'teal.1' }, { from: 'ana', to: 'lin' }]);
    expect(sc.frame(2).annotations).toMatchObject([{ from: 'ana', to: 'bo' }]);
    expect(sc.frame(4).annotations).toMatchObject([{ from: 'bo', to: 'lin' }]);
    expect(sc.duration).toBe(4.5);
  });
});

describe('split screen', () => {
  it('uses each panel’s scene art, town and clock, holding the shorter one at its end', () => {
    const lawn = scene({ title: 'Grass', town: kitTown(32, 18, 'lawn'), art: kitArt() }, s => s.wait(1));
    const road = scene({ title: 'Road', town: kitTown(32, 18), art: kitArt() }, s => s.wait(3));
    const pair = compare(lawn, road, { title: 'Paving', left: 'Before', right: 'After' });
    expect(pair.duration).toBe(3);
    const frame = pair.frame(2);
    expect(frame.comparison!.left.state.t).toBe(1);
    expect(frame.comparison!.right.state.t).toBe(2);
    const out = new Surface(pair.width, pair.height);
    const r = createRenderer(pair.town);
    r.render(frame, out);
    expect(pixel(out, 120, 135)).toEqual(colorOf('moss.1'));
    expect(pixel(out, 240, 135)).toEqual(colorOf('steel.0'));
    expect(pixel(out, 360, 135)).toEqual(colorOf('steel.3'));
    r.render(compare(road, lawn).frame(0), out);
    expect(pixel(out, 120, 135)).toEqual(colorOf('steel.3'));
    expect(pixel(out, 360, 135)).toEqual(colorOf('moss.1'));
    expect(() => compare(pair, road)).toThrow(/nest/);
  });

  it('seeks the gallery comparison in either order and keeps the chart in step with the marks', () => {
    const r = createRenderer(demo.town);
    const image = new Surface(demo.width, demo.height);
    r.render(demo.frame(11), image);
    const reference = Buffer.from(image.data);
    for (const t of [5, 9, 15, 1]) {
      const frame = demo.frame(t);
      for (const { state } of [frame.comparison!.left, frame.comparison!.right]) {
        const chart = state.graphics![0]!;
        if (chart.kind !== 'chart') throw new Error('Expected chart');
        expect(chart.values.at(-1)).toBe(state.actors.filter(a => a.mark === 'idea').length);
      }
      r.render(frame, image);
    }
    r.render(demo.frame(11), image);
    expect(reference.equals(Buffer.from(image.data))).toBe(true);
    expect(demo.beats?.some(b => b.what.startsWith('Right:'))).toBe(true);
  });
});
