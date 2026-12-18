import { describe, expect, it } from 'vitest';
import { renderFrame } from '../src/render';
import { scene, type SceneBuilder } from '../src/scene';
import { willowSquare } from '../src/towns';
import { tileAt } from '../src/world/grid';

const film = (script: (s: SceneBuilder) => void) => scene({ town: willowSquare, title: 'Interactions' }, script);

describe('items in a scene', () => {
  it('moves a payment from wallet to flight to wallet, independent of seek order', () => {
    const sc = film(s => {
      const ana = s.actor('ana', { at: [10, 10], inventory: { coin: 5 } });
      const bo = s.actor('bo', { at: [7, 10], inventory: { bread: 1 } });
      s.camera.cut([8, 10], { zoom: 2 });
      s.wait(1);
      ana.give(bo, 'coin', 3);
      expect(bo.count('coin')).toBe(3);
      expect(ana.count('coin')).toBe(2);
      bo.give(ana, 'bread');
      expect(ana.count('bread')).toBe(1);
    });
    const mid = sc.frame(1.4);
    expect(mid.transfers?.[0]).toMatchObject({ from: 'ana', to: 'bo', item: 'coin', amount: 3 });
    expect(mid.transfers?.[0].progress).toBeCloseTo(0.5);
    expect(mid.actors.map(a => a.inventory?.coin ?? 0)).toEqual([2, 0]);
    expect(sc.frame(1.8).actors[1].inventory).toEqual({ coin: 3, bread: 0 });
    expect(sc.frame(0).actors[0].inventory).toEqual({ coin: 5 });
    expect(sc.frame(sc.duration).actors[0].inventory).toEqual({ coin: 2, bread: 1 });
    expect(sc.frame(1.4)).toEqual(mid);
    expect(sc.beats?.find(b => b.what.includes('gives 3 coin'))).toMatchObject({ start: 1, end: 1.8 });
    const pixels = renderFrame(sc, 1.4);
    expect(renderFrame(sc, 1.4).data).toEqual(pixels.data);
  });

  it('credits earlier arrivals from later branches before spending those funds', () => {
    const sc = film(s => {
      const ana = s.actor('ana', { at: [9, 10], inventory: { letter: 1 } });
      const bo = s.actor('bo', { at: [7, 10] });
      const raj = s.actor('raj', { at: [5, 10] });
      s.together(() => {
        s.sequence(() => { s.wait(0.8); bo.give(raj, 'letter'); });
        ana.give(bo, 'letter');
      });
    });
    expect(sc.frame(1.6).actors[2].inventory?.letter).toBe(1);
  });

  it('lets an actor deplete and refill a pile', () => {
    const sc = film(s => {
      const ana = s.actor('ana', { at: [9, 10] });
      s.stock([7, 10], 'apple', 2);
      s.wait(1);
      ana.take([7, 10], 'apple', 2);
      ana.drop([7, 10], 'apple');
      s.wait(1);
      s.stock([7, 10], 'apple', 0);
    });
    expect(sc.frame(0).resources).toEqual([{ x: 120, y: 172, item: 'apple', amount: 2 }]);
    expect(sc.frame(1.4).resources).toBeUndefined();
    expect(sc.frame(1.4).transfers?.[0].from).toEqual({ x: 120, y: 172 });
    expect(sc.frame(2.6).resources?.[0].amount).toBe(1);
    expect(sc.frame(2.6).actors[0].inventory?.apple).toBe(1);
    expect(sc.frame(sc.duration).resources).toBeUndefined();
  });

  it('resolves stock against the settled camera and keeps goods inside their room', () => {
    const sc = film(s => {
      s.together(() => {
        s.stock([willowSquare.interiors!.bakery.places.customer.tx, willowSquare.interiors!.bakery.places.customer.ty], 'bread', 2);
        s.camera.inside('bakery');
      });
      const bo = s.actor('bo', { at: 'bakery:counter.behind' });
      bo.take('bakery:customer', 'bread');
      s.camera.outside();
      s.wait(1);
    });
    expect(sc.frame(0.4).resources?.[0].amount).toBe(1);
    expect(sc.frame(0.4).transfers?.[0].to).toBe('bo');
    expect(sc.frame(1).resources).toBeUndefined();
  });

  it('rejects invalid quantities, unknown goods, double spending and self-payments', () => {
    expect(() => film(s => s.stock([6, 10], 'coin', -1))).toThrow(/non-negative/);
    expect(() => film(s => s.actor('ana', { at: [9, 10], inventory: { coin: 1.2 } }))).toThrow(/whole number/);
    expect(() => film(s => s.stock([6, 10], 'toString' as 'coin', 1))).toThrow(/Valid items: apple, bread, coin, fish, letter, wood/);
    expect(() => film(s => {
      const a = s.actor('ana', { at: [9, 10] });
      a.give(a, 'coin');
    })).toThrow(/another actor/);
    expect(() => film(s => {
      const a = s.actor('ana', { at: [9, 10], inventory: { coin: 1 } });
      const b = s.actor('bo', { at: [7, 10] });
      s.together(() => { a.give(b, 'coin'); a.drop([6, 10], 'coin'); });
    })).toThrow(/ana: not enough coin/);
    expect(() => film(s => s.actor('ana', { at: [9, 10] }).take([6, 10], 'fish'))).toThrow(/not enough fish/);
  });

  it('allows replacing a pile but rejects overlapping goods and blocked tiles', () => {
    expect(() => film(s => s.stock([7, 8], 'wood', 1))).toThrow(/walkable tile/);
    expect(() => film(s => {
      s.stock([7, 10], 'wood', 1);
      s.stock([7, 10], 'fish', 1);
    })).toThrow(/separate tile/);
    const sc = film(s => {
      s.stock([7, 10], 'wood', 1);
      s.wait(1);
      s.stock([7, 10], 'wood', 0);
      s.stock([7, 10], 'fish', 1);
    });
    expect(sc.frame(1).resources?.[0].item).toBe('fish');
  });

  it('requires both parties to be visible in the same room throughout the handoff', () => {
    for (const otherRoom of [true, false]) {
      expect(() => film(s => {
        const a = s.actor('ana', { at: [9, 10], inventory: { wood: 1 } });
        const b = s.actor('bo', { at: otherRoom ? 'bakery:customer' : [7, 10] });
        s.together(() => {
          a.give(b, 'wood');
          s.sequence(() => { s.wait(0.2); b.hide(); s.wait(0.1); b.show(); });
        });
      })).toThrow(/same location/);
    }
  });
});

describe('status and group actions', () => {
  it('keeps marks through a gesture and a temporary emote, then clears them', () => {
    const sc = film(s => {
      const ana = s.actor('ana', { at: [7, 10] });
      ana.mark('heart');
      ana.join('crew');
      expect(s.members('crew')).toEqual([ana]);
      ana.work(1);
      ana.emote('idea', { hold: 1 });
      ana.join('visitors');
      expect(s.members('crew')).toEqual([]);
      s.wait(1);
      ana.mark(null);
      ana.join(null);
    });
    expect(sc.frame(0).actors[0]).toMatchObject({ group: 'crew', pose: 'work', mark: 'heart', emote: 'heart' });
    expect(sc.frame(1.5).actors[0]).toMatchObject({ emote: 'idea', mark: 'heart' });
    expect(sc.frame(2.5).actors[0]).toMatchObject({ group: 'visitors', emote: 'heart' });
    expect(sc.frame(3).actors[0].group).toBeUndefined();
    expect(sc.frame(3).actors[0].emote).toBeUndefined();
  });

  it('forms a line, follows a leader and gathers around a free centre', () => {
    const sc = film(s => {
      const ana = s.actor('ana', { at: [10, 10] });
      const bo = s.actor('bo', { at: [7, 10] });
      s.queueAt([7, 10], [bo, ana], { speed: 2 });
      s.wait(0.5);
      ana.follow(bo, [4, 10], { speed: 2 });
      s.wait(0.5);
      s.gatherAt([8, 10], [ana, bo]);
    });
    const tiles = (t: number) => sc.frame(t).actors.map(a => tileAt(a.x, a.y).tx);
    expect(tiles(1.1)).toEqual([8, 7]);
    expect(sc.frame(1.1).actors.map(a => a.dir)).toEqual(['left', 'left']);
    expect(tiles(2.5)).toEqual([6, 5]);
    expect(tiles(3.1)).toEqual([5, 4]);
    expect(tiles(sc.duration).sort()).toEqual([7, 9]);
  });

  it('rejects duplicates, blocked slots and invalid marks', () => {
    expect(() => film(s => {
      const a = s.actor('ana', { at: [9, 10] });
      s.gatherAt([7, 10], [a, a]);
    })).toThrow(/distinct actors/);
    expect(() => film(s => s.queueAt([7, 8], [s.actor('ana', { at: [9, 10] })]))).toThrow(/blocked/);
    expect(() => film(s => s.actor('ana', { at: [7, 10] }).mark('unknown'))).toThrow(/Valid emotes/);
  });
});
