import { describe, expect, it } from 'vitest';
import exchange from '../scenes/market-exchange';
import { readGuide } from '../src/mcp/tools';
import { scene } from '../src/scene';
import { willowSquare } from '../src/towns';

describe('exchanges with live counters', () => {
  it('accounts for the entire payment and loaf on every frame, including time in transit', () => {
    for (let i = 0; i <= exchange.duration * exchange.fps; i++) {
      const frame = exchange.frame(i / exchange.fps);
      for (const item of ['coin', 'bread']) {
        const held = frame.actors.reduce((sum, a) => sum + (a.inventory?.[item] ?? 0), 0);
        const moving = frame.transfers?.filter(f => f.item === item).reduce((sum, f) => sum + f.amount, 0) ?? 0;
        expect(held + moving).toBe(item === 'coin' ? 5 : 1);
      }
      for (const g of frame.graphics ?? []) {
        if (g.kind !== 'counter') continue;
        const actor = frame.actors.find(a => a.id === g.actor)!;
        expect(g.value).toBe(actor.inventory?.coin ?? 0);
      }
    }
    const last = exchange.frame(exchange.duration);
    expect(last.graphics).toMatchObject([{ actor: 'bo', value: 3 }, { actor: 'ana', value: 2 }]);
    expect(last.actors.find(a => a.id === 'ana')?.inventory).toMatchObject({ bread: 1, coin: 2 });
  });

  it('settles pile and counter tiles against a parallel camera cut before sampling either', () => {
    const sc = scene({ title: 'Two rooms', town: willowSquare }, (s) => {
      const bo = s.actor('bo', { at: 'bakery:counter.behind' });
      s.together(() => {
        s.stock([7, 6], 'bread', 2);
        s.counter([7, 6], { item: 'bread' });
        s.camera.inside('bakery');
      });
      s.wait(1);
      bo.take('bakery:counter.front', 'bread');
      s.camera.outside();
      s.wait(1);
      s.camera.inside('bakery');
      s.wait(1);
    });
    const outside = sc.frame(2);
    expect(outside.graphics).toBeUndefined();
    expect(outside.resources).toBeUndefined();
    expect(sc.frame(3).graphics).toMatchObject([{ value: 1 }]);
    expect(sc.frame(1.4).transfers).toHaveLength(1);
    expect(sc.frame(0).graphics).toMatchObject([{ value: 2 }]);
    expect(sc.frame(0).resources).toMatchObject([{ amount: 2 }]);
  });

  it('makes both feature guides available to an MCP client', () => {
    expect(readGuide('interactions')).toContain('give(');
    expect(readGuide('graphics')).toContain('counter(');
  });
});
