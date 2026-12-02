// The smithy: an anvil on its block, the forge with a fire that never goes out, a
// workbench, a rack of tools for the wall, and a grindstone.
//
// Iron is steel.1 to steel.3: the one material whose base is a dark tone.
import type { PropDef } from '../../core/types';
import { Canvas, glow, outlined, STONE, WOOD } from './draw';

// An anvil on a block of wood: the horn points left, the face on top catches the light.
const anvilArt = `
  ................
  ................
  ..3333333333333.
  .33444444444332.
  .2222222222221..
  ...22222222211..
  ......22221.....
  ......22221.....
  .....2222211....
  ....222222211...
  ...wwwwwwwwww...
  ..wwwwwwwwwwwv..
  ..wwwwwwwwwwvv..
  ..vvvvvvvvvvvu..
  ..vvvvvvvvvvvu..
  ..vvvvvvvvvvvu..
  ..vvvvvvuuuuvu..
  ..vvvvvvvvvvvu..
  ...uuuuuuuuuu...
  ................
`;

// The forge fire: three frames over a bed of coals. The two bottom rows never change.
const forgeFlames = [
  `
  ....q.......
  ...qq....q..
  ..qqrq..qq..
  ..qrrq.qrq..
  .qqrrqqqrqq.
  .qrrrrqrrrq.
  yqqrrrrrrqqy
  xypyqpyqypyx
  `,
  `
  .......q....
  ..q...qq....
  ..qq..qrq...
  .qrq.qqrq.q.
  .qrqqqrrqqq.
  qqrrrqrrrrq.
  yqqrrrrrrqqy
  xypyqpyqypyx
  `,
  `
  .....q......
  .q...qq.....
  .qq.qrq..q..
  .qrqqrq.qq..
  qqrrqrqqrq..
  .qrrrrrrrqq.
  yqqrrrrrrqqy
  xypyqpyqypyx
  `,
];

// The forge: a stone hearth with a deep fire bed, under a stone hood and its chimney.
function forgeArt(frame: number): string {
  const c = new Canvas(32, 42);
  // the chimney and the hood, widening down to the hearth
  c.rect(11, 1, 10, 9, '3').rect(11, 1, 2, 9, '4').rect(19, 1, 2, 9, '2').rect(11, 5, 8, 1, '2');
  for (let y = 10; y <= 17; y++) {
    const half = 5 + Math.round((y - 9) * 1.2);
    c.rect(16 - half, y, half * 2, 1, '3').rect(16 - half, y, 2, 1, '4').rect(16 + half - 2, y, 2, 1, '2');
  }
  c.rect(2, 18, 28, 2, '4').rect(28, 18, 2, 2, '3').rect(2, 20, 28, 1, '2');
  c.rect(8, 13, 5, 1, '2').rect(18, 15, 6, 1, '2');
  // the fire bed: sooty inside, a pillar each side
  c.rect(2, 21, 28, 9, '1').rect(2, 21, 3, 9, '4').rect(27, 21, 3, 9, '3');
  c.rect(5, 28, 22, 2, 'x').rect(6, 28, 3, 1, 'y').rect(22, 28, 4, 1, 'y').rect(5, 27, 4, 1, 'x').rect(23, 27, 4, 1, 'x');
  c.stamp(forgeFlames[frame]!, 10, 22);
  // the hearth: a block of pale stone with a few joints
  c.box(1, 30, 30, 2, 9, STONE);
  c.rect(6, 35, 6, 1, '2').rect(20, 37, 5, 1, '2').rect(14, 33, 1, 3, '2');
  return c.text();
}
const fireGlow = { q: 'q', r: 'r', p: 'p', y: 'p' };
/** The glow of the forge: only the fire bed, never the stone. */
const forgeGlow = forgeArt(0).split('\n').map((r, y) => (y >= 21 && y < 30 ? r : '.'.repeat(r.length))).join('\n');

// A workbench with a closed front, tall enough to hide the feet of whoever works behind
// it: a hammer and a horseshoe on its top, an iron vise at the right end, a drawer.
function workbenchArt(): string {
  const c = new Canvas(32, 28);
  c.box(1, 7, 30, 5, 12, WOOD);
  c.rect(1, 9, 29, 1, 'v').rect(1, 12, 30, 1, 'u');
  c.rect(3, 14, 12, 5, 'u').rect(4, 15, 11, 4, 'v').rect(4, 18, 11, 1, 'w').rect(8, 16, 3, 1, 'q');
  c.rect(17, 14, 1, 9, 'u').rect(24, 14, 1, 9, 'u');
  c.rect(2, 24, 3, 3, 'v').rect(27, 24, 3, 3, 'u');
  // a hammer lying on the top, its head to the left
  c.stamp(`
    22......
    22uuuuuu
    21......
  `, 3, 6);
  // a horseshoe
  c.stamp(`
    .333.
    3...2
    3...2
    3...2
  `, 14, 6);
  // the vise: two iron jaws on a screw
  c.stamp(`
    33.32
    33.32
    33232
    22221
    .221.
  `, 24, 3);
  return c.text();
}

// A rack of tools on the wall: a board with a hammer, a pair of tongs and a horseshoe,
// each big enough to name from across the room.
function toolRackArt(): string {
  const c = new Canvas(32, 32);
  c.rect(2, 5, 28, 18, 'w').rect(29, 5, 1, 18, 'v').rect(2, 22, 28, 1, 'v').rect(2, 5, 28, 1, 'v');
  c.stamp(`
    2222222
    2222221
    2222221
    1111111
    ..uu...
    ..uu...
    ..uu...
    ..uu...
    ..uu...
    ..uu...
    ..uu...
    ..uu...
  `, 4, 8);
  c.stamp(`
    22...22
    22...22
    .22.22.
    ..222..
    ..212..
    ..222..
    .22.22.
    .2...2.
    22...22
    2.....2
    2.....2
    2.....2
  `, 13, 8);
  c.stamp(`
    .33332.
    3333322
    33...22
    33...22
    33...22
    33...22
    33...22
    33...22
  `, 22, 10);
  return c.text();
}

// A grindstone: a wheel of pale stone on a wooden trestle, a crank on its axle.
const grindstoneArt = `
  ................
  .....44444......
  ...445444433....
  ..44544444433...
  ..4544444443311.
  .4444444444431u.
  .44444uu44443.u.
  .44444uu44433...
  .4444444444331..
  ..44444444333...
  ..w4444443333v..
  .wwv33333333vvu.
  .wvvvvvvvvvvvvu.
  .wvuuuuuuuuuuvu.
  ..wv........vu..
  ..wv........vu..
  ..wv........vu..
  .wwv........vuu.
  .wvv........vuu.
  ................
`;

const forgeFrames = [0, 1, 2].map((f) => outlined(forgeArt(f)));

/** The smithy. */
export const smithyProps: Record<string, PropDef> = {
  anvil: { id: 'anvil', sprite: outlined(anvilArt), footprint: { w: 1, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
  forge: {
    id: 'forge',
    sprite: forgeFrames[0]!,
    anim: { frames: forgeFrames, fps: 6 },
    emissive: glow(forgeGlow, fireGlow),
    footprint: { w: 2, h: 1 },
    lights: [{ dx: 16, dy: -16, radius: 64, slot: 'ochre.1', flicker: 0.35 }],
    places: { front: { dx: 0, dy: 1 } },
  },
  workbench: { id: 'workbench', sprite: outlined(workbenchArt()), footprint: { w: 2, h: 1 }, places: { behind: { dx: 0, dy: -1 }, front: { dx: 0, dy: 1 } } },
  'tool-rack': { id: 'tool-rack', sprite: outlined(toolRackArt()), castHeight: 0 },
  grindstone: { id: 'grindstone', sprite: outlined(grindstoneArt), footprint: { w: 1, h: 1 } },
};
