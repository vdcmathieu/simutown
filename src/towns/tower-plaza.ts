/**
 * Tower Plaza: the business district on one screen, 30 x 17 tiles.
 *
 * The offices stand along the top and step down from west to east: the glass tower (columns
 * 0-4, its base on row 9), the stepped tower (5-8, row 8), the concrete office block (10-15,
 * row 7), then the bank (17-22) and the studio (23-26) on row 6, with a billboard beside
 * them and trees on the lawn behind, well clear of the roofs. The bank, the studio and the
 * canteen are two tiles deep, the others three: the row behind each is free to walk. In front of them lies the paved plaza (rows 7-11): the
 * bus shelter and its sign before the stepped tower, the water wall before the office block,
 * the coffee cart, the sculpture and a bench before the bank, and the canteen in the east
 * (columns 25-29, row 10).
 *
 * Row 12 is the footway, with street lights, and in the east a strip of four parking bays. The street is rows 13-14: two lanes of asphalt, a centre line,
 * and a zebra crossing at columns 15-16 between two traffic lights. Row 15 is the far
 * footway, with the flagpoles in the east, and row 16 a strip of lawn with hedges and trees.
 *
 * Every office faces south, so its door place is the paved tile below its door.
 */
import type { Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';
import { breakRoom, meetingRoom, receptionLobby, towerPlazaRooms } from './office-rooms';

const LEGEND: Record<string, string> = {
  g: 'grass',
  m: 'meadow',
  p: 'pavement',
  a: 'asphalt',
};

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  ggggggggggggggggmmggggggggmmgg
  gggggggggggggggggmmggggggggmmg
  gggggggggggggggggggggggggggggg
  ggggggggggggggggggggggggggggmg
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  ggggggggggpppppppppppppppppppp
  gggggggggppppppppppppppppppppp
  pppppppppppppppppppppppppppppp
  pppppppppppppppppppppppppppppp
  pppppppppppppppppppppppppppppp
  pppppppppppppppppppppaaaaaaaap
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
  pppppppppppppppppppppppppppppp
  ggggggmmgggggggggggggggmmggggg
`;

/** The dashes of the centre line: one per tile of the street, but not on the crossing. */
const CENTRE_LINE: PropSpec[] = Array.from({ length: 30 }, (_, x) => x)
  .filter((x) => x !== 15 && x !== 16)
  .map((x) => ({ kind: 'lane-line', at: [x, 13] as [number, number] }));

const PROPS: PropSpec[] = [
  // the offices, west to east
  { kind: 'tower', at: [0, 9] },
  { kind: 'tower-stepped', at: [5, 8] },
  { kind: 'office-block', at: [10, 7] },
  { kind: 'bank', at: [17, 6] },
  { kind: 'studio', at: [23, 6] },
  { kind: 'canteen', at: [25, 10] },
  { kind: 'billboard', at: [27, 6] },
  // the lawn behind the low offices
  { kind: 'tree', at: [16, 3] },
  { kind: 'tree', at: [20, 1] },
  { kind: 'tree', at: [25, 1] },
  { kind: 'oak', at: [28, 2] },
  { kind: 'bush', at: [9, 7] },
  { kind: 'bush', at: [16, 6] },
  // the plaza
  { kind: 'bike-rack', at: [3, 11] },
  { kind: 'bus-shelter', at: [5, 11] },
  { kind: 'bus-stop', at: [8, 11] },
  { kind: 'planter-tree', at: [11, 8] },
  { kind: 'planter-tree', at: [14, 8] },
  { kind: 'water-wall', at: [11, 10] },
  { kind: 'coffee-cart', at: [16, 10] },
  { kind: 'planter-hedge', at: [17, 7] },
  { kind: 'planter-hedge', at: [21, 7] },
  { kind: 'plaza-sculpture', at: [20, 10] },
  { kind: 'plaza-bench', at: [22, 9] },
  { kind: 'bollard-row', at: [21, 11] },
  { kind: 'bollard-row', at: [22, 11] },
  { kind: 'bollard-row', at: [23, 11] },
  // the footway
  { kind: 'street-light', at: [1, 12] },
  { kind: 'street-light', at: [10, 12] },
  { kind: 'traffic-light', at: [14, 12] },
  { kind: 'recycling-bins', at: [19, 12] },
  { kind: 'fire-hydrant', at: [20, 12] },
  { kind: 'street-light', at: [29, 12] },
  // the street
  ...CENTRE_LINE,
  { kind: 'zebra-crossing', at: [15, 13] },
  { kind: 'zebra-crossing', at: [15, 14] },
  { kind: 'parking-bay', at: [21, 12] },
  { kind: 'parking-bay', at: [23, 12] },
  { kind: 'parking-bay', at: [25, 12] },
  { kind: 'parking-bay', at: [27, 12] },
  { kind: 'car-green', at: [21, 12] },
  { kind: 'car-plum', at: [25, 12] },
  { kind: 'taxi', at: [1, 13] },
  { kind: 'car-teal', at: [17, 13] },
  { kind: 'delivery-van', at: [8, 14] },
  { kind: 'car-red', at: [24, 14] },
  // the far footway and its lawn
  { kind: 'traffic-light', at: [14, 15] },
  { kind: 'street-light', at: [6, 15] },
  { kind: 'street-light', at: [21, 15] },
  { kind: 'flagpoles', at: [26, 15] },
  { kind: 'hedge-h-l', at: [2, 16] },
  { kind: 'hedge-h', at: [3, 16] },
  { kind: 'hedge-h-r', at: [4, 16] },
  { kind: 'flowers-yellow', at: [8, 16] },
  { kind: 'tree', at: [10, 16] },
  { kind: 'hedge-h-l', at: [18, 16] },
  { kind: 'hedge-h', at: [19, 16] },
  { kind: 'hedge-h-r', at: [20, 16] },
  { kind: 'flowers', at: [13, 16] },
  { kind: 'tree', at: [23, 16] },
];

/** Tower Plaza, the downtown pack's town. `describeTown(towerPlaza)` prints its map and places. */
export const towerPlaza: Town = defineTown({
  name: 'Tower Plaza',
  interiors: { ...towerPlazaRooms, 'tower-stepped': meetingRoom, bank: receptionLobby, canteen: breakRoom },
  terrain: TERRAIN,
  legend: LEGEND,
  props: PROPS,
  places: {
    plaza: [15, 9],
    'bus-queue': [8, 12],
    'crossing-north': [15, 12],
    'crossing-south': [15, 15],
    'car-park': [24, 11],
    'street-west': [0, 15],
    'street-east': [29, 15],
    lawn: [12, 16],
  },
});
