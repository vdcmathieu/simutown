/**
 * The office pack of the interior kit, and the rooms it furnishes: the inside of the
 * buildings of Tower Plaza and Iron Yard, and the two rooms that stand on their own.
 */
import { describe, expect, it } from 'vitest';
import { art } from '../src/art';
import { officeProps, officeTerrain, openSides } from '../src/art/interior/office';
import type { Town } from '../src/core/types';
import { scene } from '../src/scene';
import { ironYard, managerOffice, serverRoom, towerPlaza } from '../src/towns';
import { findPath, isWalkable } from '../src/world';
import { lintProp, lintTerrain } from '../tools/pack-lint';

const towns: [string, Town][] = [
  ['Tower Plaza', towerPlaza],
  ['Iron Yard', ironYard],
];
const behindDoors = towns.flatMap(([name, town]) => Object.entries(town.interiors ?? {}).map(([building, room]) => [`${name}: ${building}`, town, building, room] as const));
const allRooms: [string, Town][] = [...behindDoors.map(([label, , , room]) => [label, room] as [string, Town]), ['manager office', managerOffice], ['server room', serverRoom]];

describe('the office pack', () => {
  it('is in the interior kit and passes the lint of the style rules', () => {
    for (const id of [...Object.keys(officeProps), ...Object.keys(officeTerrain)]) expect(art.props[id] ?? art.terrain[id], id).toBeDefined();
    const complaints = [
      ...Object.entries(officeProps).flatMap(([id, def]) => lintProp(def, id, openSides[id] ?? []).map((c) => `${id}: ${c}`)),
      ...Object.entries(officeTerrain).flatMap(([id, def]) => lintTerrain(def, id).map((c) => `${id}: ${c}`)),
    ];
    expect(complaints).toEqual([]);
  });

  it('puts a room behind six doors of Tower Plaza and two of Iron Yard', () => {
    expect(Object.keys(towerPlaza.interiors ?? {}).sort()).toEqual(['bank', 'canteen', 'office-block', 'studio', 'tower', 'tower-stepped']);
    expect(Object.keys(ironYard.interiors ?? {}).sort()).toEqual(['factory', 'gatehouse']);
  });

  it.each(allRooms)('%s is a room of at most 14 x 7 tiles inside its ink, with a door on the bottom floor row', (_, room) => {
    expect(room.indoor).toBe(true);
    expect(room.w).toBeLessThanOrEqual(16);
    expect(room.h).toBeLessThanOrEqual(9);
    for (let tx = 0; tx < room.w; tx++) expect([room.terrain[tx], room.terrain[(room.h - 1) * room.w + tx]]).toEqual(['ink', 'ink']);
    const door = room.places.door!;
    expect(door.ty).toBe(room.h - 2);
    const mat = room.props.find((p) => p.kind === 'doormat');
    expect(mat && [mat.tx, mat.ty]).toEqual([door.tx, door.ty]);
  });

  it.each(allRooms)('%s: every place is reachable on foot from the door', (_, room) => {
    const door = room.places.door!;
    for (const [name, at] of Object.entries(room.places)) {
      expect(isWalkable(room, at.tx, at.ty), name).toBe(true);
      expect(findPath(room, door, at), `${name} from the door`).not.toBeNull();
    }
  });

  it.each(behindDoors)('%s: someone coming in can walk to every place and sit on every seat', (label, town, building, room) => {
    const seats = room.props.flatMap((p) => Object.keys(art.props[p.kind]?.seats ?? {}).map((seat) => [p.id ?? p.kind, seat] as const));
    const sc = scene({ title: label, town, timeOfDay: 12 }, (s) => {
      const ana = s.actor('ana', { at: `${building}.door` });
      ana.enter(building);
      s.camera.inside(building);
      for (const place of Object.keys(room.places)) ana.walkTo(`${building}:${place}`);
      for (const [prop, seat] of seats) {
        ana.sitOn(`${building}:${prop}`, seat);
        ana.walkTo(`${building}:door`);
      }
      ana.exit(building);
    });
    expect(sc.duration).toBeGreaterThan(0);
  });
});
