/**
 * Blossom Court: a walled garden in spring, one screen of 30 x 17 tiles.
 *
 * A clipped hedge closes the garden on all four sides. Along the north wall stand the
 * gardener's cottage, the glasshouse between two lemon trees, and the potting shed, with a
 * bed of sunflowers and a rose trellis in the gaps. A gravel walk (row 5) runs past their
 * doors. From the glasshouse door a rose walk leads south to the stone basin in the middle
 * of the court, which a ring of gravel goes round; a cross path (row 10) reaches the east
 * and west hedges, and the rose walk leaves the garden through the rose arch in the south
 * hedge (row 15).
 *
 * The four lawns: north-west, a pink blossom tree over a lawn of fallen petals and a bench;
 * north-east, the white blossom tree and the sundial; south-west, the lilac, the bird bath
 * and a border of peonies; south-east, the statue and a second bench. Topiary marks the
 * corners of the ring and stone urns stand at the ends of the cross path.
 *
 * Every building faces south, so its door place is the gravel tile below its door.
 */
import { art as builtinArt } from '../art';
import { gardenProps, gardenTerrain } from '../art/garden';
import type { ArtRegistry, Town } from '../core/types';
import { defineTown, type PropSpec } from '../world/town';

// The garden pack on top of the built-in art, so the town builds whether or not the
// registry already lists the pack.
const art: ArtRegistry = {
  ...builtinArt,
  props: { ...builtinArt.props, ...gardenProps },
  terrain: { ...builtinArt.terrain, ...gardenTerrain },
};

const LEGEND: Record<string, string> = {
  g: 'grass',
  m: 'meadow',
  p: 'petal-lawn',
  ':': 'garden-gravel',
  '~': 'basin',
  s: 'soil',
};

//          11111111112222222222
//012345678901234567890123456789
const TERRAIN = `
  mmmmmggggggggggggggggggggmmmmm
  mmmggggggggggggggggggggggggmmm
  gggggggggggggggggggggggggggggg
  gggggggssssgggggggssssgggggggg
  gggggggggggggggggggggggggggggg
  g::::::::::::::::::::::::::::g
  gggggggggggggg:ggggggggggggggg
  ggpppppggggggg:ggggggpppppgggg
  gpppppppggg:::::::ggpppppppggg
  ggpppppgggg:~~~~~:gggpppppgggg
  g:::::::::::~~~~~::::::::::::g
  ggggggggggg:~~~~~:gggggggggggg
  ggggggggggg:::::::gggggggggggg
  gggggggggggggg:ggggggggggggggg
  gggmmmmmmggggg:ggggggmmmmmmggg
  gggggggggggggg:ggggggggggggggg
  mmmmmmmmmggggg:gggggmmmmmmmmmm
`;

/** `kind` on every tile of a list. */
function each(kind: string, tiles: [number, number][]): PropSpec[] {
  return tiles.map((at) => ({ kind, at }));
}

/** `kind` on every tile of row y from x0 to x1. */
function row(kind: string, x0: number, x1: number, y: number): PropSpec[] {
  return Array.from({ length: x1 - x0 + 1 }, (_, i) => ({ kind, at: [x0 + i, y] as [number, number] }));
}

// The hedge all round, open only under the rose arch.
const wall: PropSpec[] = [
  { kind: 'hedge-h-l', at: [0, 2] },
  ...row('hedge-h', 1, 28, 2),
  { kind: 'hedge-h-r', at: [29, 2] },
  ...each('hedge-v', Array.from({ length: 12 }, (_, i) => [0, 3 + i] as [number, number])),
  ...each('hedge-v', Array.from({ length: 12 }, (_, i) => [29, 3 + i] as [number, number])),
  { kind: 'hedge-sw', at: [0, 15] },
  ...row('hedge-h', 1, 11, 15),
  { kind: 'hedge-h-r', at: [12, 15] },
  { kind: 'rose-arch', at: [13, 15], id: 'arch' },
  { kind: 'rose-arch-end', at: [15, 15] },
  { kind: 'hedge-h-l', at: [16, 15] },
  ...row('hedge-h', 17, 28, 15),
  { kind: 'hedge-se', at: [29, 15] },
];

const north: PropSpec[] = [
  { kind: 'cottage-blue', at: [2, 4], id: 'cottage' },
  { kind: 'glasshouse', at: [13, 4], id: 'glasshouse' },
  { kind: 'shed', at: [24, 4], id: 'shed' },
  { kind: 'lemon-tree', at: [12, 4] },
  { kind: 'lemon-tree', at: [16, 4] },
  // the sunflower bed
  { kind: 'sunflowers', at: [7, 3] },
  { kind: 'daffodils', at: [8, 3] },
  { kind: 'sunflowers', at: [9, 3] },
  { kind: 'daffodils', at: [10, 3] },
  // the trellis bed
  { kind: 'rose-trellis', at: [18, 3], id: 'trellis' },
  { kind: 'peonies', at: [20, 3] },
  { kind: 'peonies', at: [21, 3] },
  { kind: 'watering-can', at: [22, 4] },
  // trees beyond the wall
  { kind: 'tree', at: [9, 1] },
  { kind: 'tree', at: [20, 1] },
  { kind: 'pine', at: [28, 1] },
];

// The border south of the walk and the rose walk down to the basin.
const borders: PropSpec[] = [
  { kind: 'hydrangea', at: [10, 6] },
  { kind: 'peonies', at: [11, 6] },
  { kind: 'hydrangea-pink', at: [11, 7] },
  { kind: 'hydrangea', at: [12, 6] },
  { kind: 'rose-bush', at: [13, 6] },
  { kind: 'rose-bush-pink', at: [13, 7] },
  { kind: 'rose-bush-yellow', at: [15, 6] },
  { kind: 'rose-bush', at: [15, 7] },
  ...row('lavender', 16, 19, 6),
  { kind: 'hydrangea', at: [20, 7] },
  // the ring: topiary at its corners; urns where the cross path meets the hedges
  { kind: 'topiary-cone', at: [10, 8] },
  { kind: 'topiary-cone', at: [18, 8] },
  { kind: 'topiary-ball', at: [10, 12] },
  { kind: 'topiary-ball', at: [18, 12] },
  { kind: 'stone-urn', at: [1, 9] },
  { kind: 'stone-urn', at: [1, 11] },
  { kind: 'stone-urn', at: [28, 9] },
  { kind: 'stone-urn', at: [28, 11] },
  // the gate
  { kind: 'lamp', at: [12, 14] },
  { kind: 'lamp', at: [16, 14] },
  { kind: 'rose-bush-yellow', at: [11, 14] },
  { kind: 'rose-bush-pink', at: [17, 14] },
];

const lawns: PropSpec[] = [
  // north-west: the pink blossom tree
  { kind: 'blossom-tree', at: [3, 8], id: 'blossom' },
  { kind: 'bench', at: [7, 7], id: 'bench.west' },
  { kind: 'petals', at: [3, 10] },
  { kind: 'petals', at: [5, 10] },
  // north-east: the white blossom tree and the sundial
  { kind: 'blossom-tree-white', at: [22, 8], id: 'blossom.white' },
  { kind: 'sundial', at: [26, 7], id: 'sundial' },
  { kind: 'petals', at: [23, 10] },
  { kind: 'daffodils', at: [27, 9] },
  // south-west: the lilac and the bird bath
  { kind: 'lilac', at: [2, 12], id: 'lilac' },
  { kind: 'bird-bath', at: [6, 13], id: 'bird-bath' },
  { kind: 'peonies', at: [4, 14] },
  { kind: 'peonies', at: [8, 13] },
  { kind: 'butterflies', at: [8, 13] },
  { kind: 'daffodils', at: [9, 14] },
  { kind: 'sunflowers', at: [1, 14] },
  // south-east: the statue
  { kind: 'garden-statue', at: [22, 12], id: 'statue' },
  { kind: 'bench', at: [25, 12], id: 'bench.east' },
  { kind: 'hydrangea-pink', at: [28, 14] },
  { kind: 'daffodils', at: [20, 13] },
  { kind: 'peonies', at: [23, 14] },
  { kind: 'butterflies', at: [20, 13] },
  // outside the south hedge
  { kind: 'flowers-purple', at: [4, 16] },
  { kind: 'flowers-yellow', at: [24, 16] },
];

/** Blossom Court: a walled spring garden with gravel paths around a basin. */
export const blossomCourt: Town = defineTown(
  {
    name: 'Blossom Court',
    terrain: TERRAIN,
    legend: LEGEND,
    props: [...wall, ...north, ...borders, ...lawns],
    places: {
      gate: [14, 16],
      'rose.walk': [14, 7],
      'basin.north': [14, 8],
      'basin.south': [14, 12],
      'basin.west': [11, 10],
      'basin.east': [17, 10],
      'walk.west': [1, 5],
      'walk.east': [28, 5],
      'lawn.blossom': [5, 9],
      'lawn.white': [24, 9],
    },
  },
  art,
);
