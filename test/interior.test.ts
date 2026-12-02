/**
 * The interior kit: ids, footprints, places, seats, the ink rules, and how the rooms of
 * Willow Square use it.
 */
import { describe, expect, it } from 'vitest';
import { buildings, interiorProps, interiorTerrain, natureProps, streetProps, terrain } from '../src/art';
import { openSides as officeOpen } from '../src/art/interior/office';
import { slotIndex } from '../src/core/palette';
import type { Sprite } from '../src/core/sprite';
import { willowSquare } from '../src/towns';
import boards from '../tools/boards/interior';

const INK = slotIndex('steel.0');
const hasInk = (s: Sprite) => s.px.includes(INK);

/** Props that hang on the back wall: no footprint, no shadow, 32 pixels tall (the wall). */
const WALL = ['window', 'window-wide', 'wall-lamp', 'picture', 'picture-flowers', 'wall-clock', 'wall-shelf', 'menu-board', 'blackboard', 'banner', 'inner-door', 'medicine-cabinet', 'wall-mirror', 'tool-rack'];

describe('interior ids', () => {
  it('do not collide with the town art', () => {
    const outdoor = new Set([...Object.keys(terrain), ...Object.keys(natureProps), ...Object.keys(streetProps), ...Object.keys(buildings)]);
    for (const id of [...Object.keys(interiorTerrain), ...Object.keys(interiorProps)]) expect(outdoor.has(id), id).toBe(false);
  });

  it('every wall look has an upper row and a base row', () => {
    const walls = Object.keys(interiorTerrain).filter((id) => id.startsWith('wall-') && !id.endsWith('-base'));
    expect(walls.length).toBeGreaterThanOrEqual(3);
    for (const id of walls) expect(interiorTerrain[`${id}-base`], `${id}-base`).toBeDefined();
    expect(Object.keys(interiorTerrain).filter((id) => id.startsWith('floor-')).length).toBeGreaterThanOrEqual(3);
  });
});

describe('interior grounds', () => {
  it('walls and the ink are solid, floors are not', () => {
    for (const [id, def] of Object.entries(interiorTerrain)) expect(def.solid === true, id).toBe(!id.startsWith('floor-'));
  });

  it('every floor and wall draws the cap on the ink, which draws nothing', () => {
    expect(interiorTerrain.ink!.fringe).toBeUndefined();
    for (const [id, def] of Object.entries(interiorTerrain)) {
      if (id === 'ink') continue;
      expect(def.priority, id).toBeGreaterThan(interiorTerrain.ink!.priority);
      expect(def.priority, id).toBe(interiorTerrain['floor-pine']!.priority);
      expect(Object.keys(def.fringe ?? {}).sort(), id).toEqual(['e', 'n', 'ne', 'nw', 's', 'se', 'sw', 'w']);
    }
  });

  it('use no ink, except the ink itself', () => {
    for (const [id, def] of Object.entries(interiorTerrain)) {
      if (id === 'ink') continue;
      for (const s of def.variants) expect(hasInk(s), id).toBe(false);
    }
  });
});

describe('interior props', () => {
  for (const [id, def] of Object.entries(interiorProps)) {
    it(`${id}: anchored at its bottom-left corner`, () => {
      // the doormat alone reaches 4 pixels below its tile, over the front cap
      expect([def.sprite.ax, def.sprite.ay]).toEqual([0, id === 'doormat' ? def.sprite.h - 4 : def.sprite.h]);
      if (def.footprint) expect(def.sprite.w).toBe(def.footprint.w * 16);
    });

    if (def.flat) {
      it(`${id}: flat, so no ink and no footprint`, () => {
        expect(hasInk(def.sprite)).toBe(false);
        expect(def.footprint).toBeUndefined();
      });
    } else {
      it(`${id}: no coloured pixel on the edge of its box, so its outline is closed`, () => {
        const open: string[] = officeOpen[id] ?? [];
        for (const s of [def.sprite, ...(def.anim?.frames ?? [])]) {
          for (let y = 0; y < s.h; y++) {
            for (let x = 0; x < s.w; x++) {
              if (x > 0 && y > 0 && x < s.w - 1 && y < s.h - 1) continue;
              // a piece of a run (a partition, a conveyor) is open where it joins the next piece
              if ((x === 0 && open.includes('left')) || (x === s.w - 1 && open.includes('right')) || (y === 0 && open.includes('top'))) continue;
              const v = s.px[y * s.w + x]!;
              expect(v === 0 || v === INK, `${id} [${x}, ${y}]`).toBe(true);
            }
          }
        }
      });
    }

    if (def.places) {
      it(`${id}: places lie beside its footprint, never on it`, () => {
        const fp = def.footprint ?? { w: 0, h: 0 };
        for (const [name, p] of Object.entries(def.places!)) {
          const inside = p.dx >= 0 && p.dx < fp.w && p.dy <= 0 && p.dy > -fp.h;
          expect(inside, `${id}.${name}`).toBe(false);
          const beside = p.dx >= -1 && p.dx <= fp.w && p.dy >= -fp.h && p.dy <= 1;
          expect(beside, `${id}.${name}`).toBe(true);
        }
      });
    }

    if (def.seats) {
      it(`${id}: seats sit on the prop`, () => {
        for (const seat of Object.values(def.seats!)) {
          expect(seat.x).toBeGreaterThanOrEqual(4);
          expect(seat.x).toBeLessThanOrEqual(def.sprite.w - 4);
          // on the base line (drawn over the seat), or behind it, facing away (the seat drawn over them)
          expect(seat.y).toBeGreaterThanOrEqual(seat.dir === 'up' ? -16 : 0);
          expect(seat.y).toBeLessThanOrEqual(4);
          expect(def.footprint).toBeDefined();
        }
      });
    }
  }

  it('wall pieces hang on the wall: two tiles tall, no footprint, no shadow', () => {
    for (const id of WALL) {
      const def = interiorProps[id]!;
      expect(def, id).toBeDefined();
      expect(def.footprint, id).toBeUndefined();
      expect(def.castHeight, id).toBe(0);
      expect(def.sprite.h, id).toBe(32);
    }
  });

  it('windows have night glass and no light; lamps have both a glow and a light', () => {
    for (const id of ['window', 'window-wide']) {
      expect(interiorProps[id]!.emissive, id).toBeDefined();
      expect(interiorProps[id]!.lights, id).toBeUndefined();
    }
    for (const id of ['wall-lamp', 'floor-lamp', 'fireplace', 'oven', 'side-table', 'forge', 'kitchen-stove', 'candle-table', 'decorated-fir']) {
      expect(interiorProps[id]!.emissive, id).toBeDefined();
      expect(interiorProps[id]!.lights?.length, id).toBeGreaterThan(0);
    }
  });
});

// The expansion: more floors and walls, the furniture of seven more rooms, colour variants.
describe('the interior expansion', () => {
  it('adds three floors and three wall looks, each with at least three variants', () => {
    for (const id of ['floor-tile', 'floor-straw', 'floor-carpet', 'wall-log', 'wall-log-base', 'wall-tile', 'wall-tile-base', 'wall-green', 'wall-green-base']) {
      expect(interiorTerrain[id], id).toBeDefined();
      expect(interiorTerrain[id]!.variants.length, id).toBeGreaterThanOrEqual(3);
      // the same cap as the first kit, so a room may mix old and new grounds
      expect(interiorTerrain[id]!.fringe, id).toBe(interiorTerrain['floor-wood']!.fringe);
    }
  });

  it('furnishes a surgery, a smithy, a barn, an inn, a kitchen, a nursery and a fish shop', () => {
    const ids = ['surgery-bed', 'folding-screen', 'bathtub', 'anvil', 'forge', 'workbench', 'grindstone', 'stable-gate', 'hay-heap', 'manger', 'saddle-rack', 'keg-stand'];
    ids.push('bunk-bed', 'coat-stand', 'piano', 'piano-stool', 'candle-table', 'kitchen-stove', 'kitchen-sink', 'plate-dresser', 'cradle', 'rocking-chair', 'toy-chest');
    ids.push('decorated-fir', 'fish-counter', 'flower-buckets', 'cloth-rolls');
    for (const id of ids) {
      expect(interiorProps[id], id).toBeDefined();
      expect(interiorProps[id]!.footprint, id).toBeDefined();
    }
  });

  it('the forge burns: its sprite is the first frame of its fire', () => {
    const forge = interiorProps.forge!;
    expect(forge.anim!.frames.length).toBe(3);
    expect(forge.anim!.frames[0]).toBe(forge.sprite);
  });

  it('pieces people stand behind hide their feet, and the fish counter has the places of a counter', () => {
    for (const id of ['workbench', 'fish-counter']) expect(interiorProps[id]!.sprite.h, id).toBeGreaterThanOrEqual(22);
    expect(interiorProps['fish-counter']!.places).toEqual(interiorProps['bakery-counter']!.places);
    expect(interiorProps['piano-stool']!.seats!.seat!.dir).toBe('up');
    expect(interiorProps['rocking-chair']!.seats).toBeDefined();
  });

  it('colour variants keep the size, the footprint and the seats of the piece they recolour', () => {
    const colours = ['teal', 'plum', 'rose', 'blue'];
    for (const [base, skip] of [['sofa', ''], ['armchair', ''], ['rug', ''], ['bed', 'teal'], ['bed-double', 'rose'], ['rug-round', 'rose']] as const) {
      const from = interiorProps[base]!;
      for (const colour of colours.filter((c) => c !== skip)) {
        const def = interiorProps[`${base}-${colour}`]!;
        expect(def, `${base}-${colour}`).toBeDefined();
        expect([def.sprite.w, def.sprite.h]).toEqual([from.sprite.w, from.sprite.h]);
        expect(def.footprint).toEqual(from.footprint);
        expect(def.seats).toEqual(from.seats);
        expect(def.flat).toBe(from.flat);
        // recoloured, so the pixels differ
        expect(def.sprite.px).not.toEqual(from.sprite.px);
      }
    }
  });

  it('its boards are rooms that fit the frame at zoom 2, with two or three people in each', () => {
    expect(boards.length).toBeGreaterThanOrEqual(5);
    for (const board of boards) {
      expect(board.town.indoor, board.name).toBe(true);
      // at most 14 x 7 tiles, plus the ink border
      expect(board.town.w, board.name).toBeLessThanOrEqual(16);
      expect(board.town.h, board.name).toBeLessThanOrEqual(9);
      expect(board.actors!.length, board.name).toBeGreaterThanOrEqual(2);
      expect(board.actors!.length, board.name).toBeLessThanOrEqual(3);
      // whoever stands, stands on a walkable tile
      for (const a of board.actors!.filter((b) => b.pose !== 'sit')) {
        expect(board.town.solid[a.at[1] * board.town.w + a.at[0]], `${board.name}: ${a.character}`).toBeFalsy();
      }
    }
  });
});

// The rooms of Willow Square are built from this kit; their size, doors and paths are
// checked in test/willow-square-rooms.test.ts. Here: that they use the kit as it is meant.
describe('the rooms of Willow Square use the kit', () => {
  for (const [building, room] of Object.entries(willowSquare.interiors ?? {})) {
    it(`${building}: only interior grounds, a two-row back wall, wall pieces on its base row`, () => {
      for (const id of room.terrain) expect(interiorTerrain[id], id).toBeDefined();
      const row = (ty: number) => room.terrain.slice(ty * room.w + 1, (ty + 1) * room.w - 1);
      expect(row(1).every((id) => id.startsWith('wall-') && !id.endsWith('-base'))).toBe(true);
      expect(row(2).every((id) => id.startsWith('wall-') && id.endsWith('-base'))).toBe(true);
      for (const p of room.props.filter((q) => WALL.includes(q.kind))) expect(p.ty, `${p.kind} at ${p.tx}`).toBe(2);
    });
  }
});
