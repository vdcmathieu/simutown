/**
 * Iron Yard: a works at the edge of town on one screen, 30 x 17 tiles.
 *
 * The works stand along the top with their fronts on row 6: the brick factory under its
 * sawtooth roof and chimney stack (columns 0-7), the teal warehouse (9-14), the yellow
 * workshop with its door rolled half up (16-20), and the storage tank (24-26). Floodlight
 * masts stand in the gaps between them. Row 7 is the apron in front of the doors, kept clear, with hazard stripes at each
 * roller door. The concrete yard (rows 8-10) holds a stack of containers and oil drums in the
 * west, a lorry backed up to the warehouse, a forklift between two pallets, a pile of containers, and
 * in the east the gantry crane with a container under its hook. The rail siding runs along
 * the south of the yard (row 11) to a buffer stop at column 20, with two goods wagons and a
 * tank wagon on it. A chain-link fence closes the yard along its south edge (row 12) and
 * across the gap between the workshop and the tank (row 5); the sliding gate stands open
 * beside the entrance, where the cobbled lane (columns 25-26) comes in from the south past
 * the barrier arm and the gatehouse. East of the yard are the water tower and a few trees;
 * south of the fence is a strip of grass and trees, and more trees show behind the roofs.
 *
 * Every building faces south, so its `door` place is on the apron, one tile below its front
 * (the gatehouse's is on its own concrete step). The roller doors have a `dock` place.
 */
import type { Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';
import { ironYardRooms } from './office-rooms';

const LEGEND: Record<string, string> = {
  g: 'grass',
  m: 'meadow',
  c: 'yard-concrete',
  '=': 'rail-bed',
  r: 'cobble',
};

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  mmggggggggggggggggggggggggggmm
  mggggggggggggggggggggggggggggm
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  gggggggggggggggggggggggggggggg
  cccccccccccccccccccccccccccggg
  cccccccccccccccccccccccccccggg
  cccccccccccccccccccccccccccggg
  cccccccccccccccccccccccccccggg
  cccccccccccccccccccccccccccggg
  cccccccccccccccccccccccccccggg
  =====================ccccccggg
  cccccccccccccccccccccccccrrggg
  gggggmmggggggggggggggggggrrccc
  ggggggggggggggggmmgggggggrrggg
  mggggggggggggggggggggggggrrggm
  mmgggggggggggggggggggggggrrgmm
`;

/** A chain-link run along a row: it starts and ends on a post. */
function fenceRow(ty: number, from: number, to: number): PropSpec[] {
  const out: PropSpec[] = [];
  for (let tx = from; tx <= to; tx++) {
    out.push({ kind: tx === from ? 'chain-fence-h-left' : tx === to ? 'chain-fence-h-right' : 'chain-fence-h', at: [tx, ty] });
  }
  return out;
}

const PROPS: PropSpec[] = [
  // the works along the top
  { kind: 'factory', at: [0, 6], id: 'factory' },
  { kind: 'factory-smoke', at: [7, 1] },
  { kind: 'warehouse', at: [9, 6] },
  { kind: 'workshop', at: [16, 6] },
  { kind: 'floodlight', at: [8, 6] },
  { kind: 'floodlight', at: [15, 6] },
  { kind: 'hazard-stripes', at: [4, 7] },
  { kind: 'hazard-stripes', at: [5, 7] },
  { kind: 'hazard-stripes', at: [10, 7] },
  { kind: 'hazard-stripes', at: [11, 7] },
  { kind: 'hazard-stripes', at: [12, 7] },
  { kind: 'hazard-stripes', at: [17, 7] },
  { kind: 'hazard-stripes', at: [18, 7] },
  // the yard, west to east
  { kind: 'container-stack', at: [0, 10] },
  { kind: 'oil-drum', at: [4, 9] },
  { kind: 'oil-drum-yellow', at: [4, 10] },
  { kind: 'oil-drum-blue', at: [5, 9] },
  { kind: 'lorry', at: [8, 9] },
  { kind: 'pallet-boxes', at: [12, 8] },
  { kind: 'forklift', at: [13, 8] },
  { kind: 'pallet-boxes', at: [15, 8] },
  { kind: 'traffic-cone', at: [7, 10] },
  { kind: 'traffic-cone', at: [12, 9] },
  { kind: 'hazard-barrier', at: [9, 10] },
  { kind: 'container-teal', at: [18, 9] },
  { kind: 'container', at: [17, 10] },
  { kind: 'welding-spark', at: [16, 10] },
  { kind: 'gantry-crane', at: [21, 10] },
  { kind: 'container-yellow', at: [22, 9] },
  { kind: 'storage-tank', at: [24, 6] },
  // the siding
  { kind: 'goods-wagon', at: [2, 11] },
  { kind: 'tank-wagon', at: [6, 11] },
  { kind: 'goods-wagon', at: [12, 11], id: 'goods-wagon-east' },
  { kind: 'buffer-stop', at: [20, 11] },
  { kind: 'warning-beacon', at: [22, 11] },
  // the boundary and the gate
  ...fenceRow(12, 0, 20),
  { kind: 'yard-gate', at: [21, 12] },
  { kind: 'barrier-arm', at: [24, 12] },
  { kind: 'gatehouse', at: [27, 12], id: 'gatehouse' },
  // the gap between the workshop and the tank, closed at the yard's north edge
  ...fenceRow(5, 21, 23),
  { kind: 'lamp', at: [24, 15] },
  // outside the fence
  { kind: 'water-tower', at: [28, 8] },
  { kind: 'tree', at: [28, 4] },
  { kind: 'bush', at: [29, 10] },
  { kind: 'oak', at: [2, 2] },
  { kind: 'tree', at: [11, 2] },
  { kind: 'pine', at: [14, 2] },
  { kind: 'tree', at: [19, 2] },
  { kind: 'bush-large', at: [23, 3] },
  { kind: 'tree', at: [25, 3] },
  { kind: 'tree', at: [2, 15] },
  { kind: 'bush', at: [6, 14] },
  { kind: 'oak', at: [10, 15] },
  { kind: 'flowers-yellow', at: [13, 14] },
  { kind: 'tree', at: [16, 15] },
  { kind: 'bush-large', at: [20, 14] },
  { kind: 'flowers', at: [19, 16] },
  { kind: 'bench', at: [22, 14] },
  { kind: 'tree', at: [28, 16] },
];

/** Iron Yard, the industrial pack's town. `describeTown(ironYard)` prints its map and places. */
export const ironYard: Town = defineTown({
  name: 'Iron Yard',
  interiors: ironYardRooms,
  terrain: TERRAIN,
  legend: LEGEND,
  props: PROPS,
  places: {
    apron: [7, 7],
    yard: [10, 8],
    siding: [11, 10],
    crane: [24, 10],
    gate: [25, 13],
    lane: [26, 15],
    green: [12, 14],
  },
});
