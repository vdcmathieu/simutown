// Machines: the server racks with their blinking lights, and for the workshop floor a
// stamping press, a conveyor that runs and joins, and a control desk with lit buttons.
import type { Sprite } from '../../../core/sprite';
import type { PropDef } from '../../../core/types';
import { Canvas, glow, outlined } from '../draw';
import { type OpenSide, outlinedOpen } from './kit';

/** The lights of a rack: green, amber and blue, some of which go out on the odd frames. */
const LIGHTS = ['j', 'q', 'j', 'f', 'j', 'j', 'q', 'f'];

/** One server cabinet 14 wide at `x`: seven units, each with two lights and a vent. */
function cabinet(c: Canvas, x: number, frame: number, seed: number): void {
  c.rect(x + 1, 1, 12, 1, '4').rect(x, 2, 14, 34, '3').rect(x + 13, 2, 1, 34, '2').rect(x, 35, 14, 1, '2');
  c.rect(x + 2, 4, 10, 30, '1');
  for (let u = 0; u < 7; u++) {
    const y = 5 + u * 4;
    c.rect(x + 2, y, 10, 3, '2').rect(x + 7, y + 1, 4, 1, '1');
    const a = LIGHTS[(u + seed) % LIGHTS.length]!;
    const b = LIGHTS[(u * 3 + seed + 1) % LIGHTS.length]!;
    // every third light blinks: it is out on the odd frames
    c.px(x + 3, y + 1, (u + seed) % 3 === 0 && frame % 2 === 1 ? '1' : a);
    c.px(x + 5, y + 1, (u + seed) % 3 === 1 && frame % 2 === 0 ? '1' : b);
  }
  c.rect(x + 1, 36, 2, 1, '2').rect(x + 11, 36, 2, 1, '2');
}
function rackArt(frame: number): string {
  const c = new Canvas(16, 38);
  cabinet(c, 1, frame, 0);
  return c.text();
}
function doubleRackArt(frame: number): string {
  const c = new Canvas(32, 38);
  cabinet(c, 1, frame, 0);
  cabinet(c, 17, frame, 3);
  c.rect(15, 2, 2, 34, '0');
  return c.text();
}
const lightGlow = { j: 'j', q: 'r', f: 'f' };

// A stamping press painted blue: a head on two columns, a steel ram that comes down on a
// yellow blank lying on the bed, a red button and a green light on the right column.
// `drop` is how far the ram is down, 0 to 8.
function pressArt(drop: number): string {
  const c = new Canvas(32, 39);
  c.rect(8, 8, 16, 18, '3');
  c.rect(11, 8, 10, 6 + drop, '4').rect(20, 8, 1, 6 + drop, '3').rect(10, 14 + drop, 12, 2, '2');
  c.rect(2, 1, 28, 7, '9').rect(2, 1, 28, 1, 'f').rect(29, 2, 1, 6, '8').rect(2, 7, 28, 1, '8');
  c.rect(3, 8, 5, 18, '9').rect(3, 8, 1, 18, 'f').rect(24, 8, 5, 18, '9').rect(28, 8, 1, 18, '8');
  c.rect(26, 12, 2, 2, 'y').rect(26, 16, 2, 2, 'j');
  c.rect(8, 24, 16, 1, 'q').rect(8, 25, 16, 1, 'p');
  c.rect(1, 26, 30, 3, '4').rect(30, 26, 1, 3, '3');
  c.rect(1, 29, 30, 9, '9').rect(30, 29, 1, 9, '8').rect(1, 37, 30, 1, '8').rect(1, 29, 30, 1, 'f');
  c.rect(5, 32, 10, 3, '8').rect(6, 33, 8, 1, 'f');
  return c.text();
}

/**
 * One tile of conveyor: a far rail, a dark belt whose slats move right by a pixel a
 * frame, a yellow near rail and steel legs. `end` closes that end with a pale roller.
 */
function conveyorArt(frame: number, end?: 'left' | 'right'): string {
  const c = new Canvas(16, 22);
  const [x0, x1] = end === 'left' ? [2, 15] : end === 'right' ? [0, 13] : [0, 15];
  const w = x1 - x0 + 1;
  c.rect(x0, 1, w, 1, 'q').rect(x0, 2, w, 1, 'p');
  for (let x = x0; x <= x1; x++) c.rect(x, 3, 1, 6, (x - frame + 16) % 4 === 0 ? '4' : '2');
  c.rect(x0, 9, w, 2, 'q').rect(x0, 11, w, 1, 'p');
  if (end === 'left') c.rect(1, 4, 2, 4, '4');
  if (end === 'right') c.rect(13, 4, 2, 4, '4').rect(14, 4, 1, 4, '3');
  const leg = end === 'left' ? 4 : end === 'right' ? 10 : 7;
  c.rect(leg, 12, 2, 9, '3').rect(leg + 1, 12, 1, 9, '2');
  return c.text();
}

// The control desk: a teal console with a dark panel on top carrying lit buttons, a dial
// and a lever, and a raised steel lip along its back.
function controlDeskArt(): string {
  const c = new Canvas(32, 23);
  c.rect(1, 1, 30, 1, '4').rect(1, 2, 30, 1, '3');
  c.rect(1, 3, 30, 7, '2').rect(30, 3, 1, 7, '1');
  ([[3, 'y'], [7, 'q'], [11, 'j'], [3, 'f'], [7, 'y'], [11, 'q']] as const).forEach(([x, tone], i) => c.rect(x, i < 3 ? 4 : 7, 2, 2, tone));
  c.stamp(`
    .cccc.
    cc1ccb
    c1cccb
    .cbbb.
  `, 16, 4);
  c.rect(25, 3, 2, 4, '4').rect(24, 2, 4, 2, 'y').rect(24, 7, 4, 2, '3');
  c.rect(1, 10, 30, 1, '4');
  c.rect(1, 11, 30, 11, '7').rect(30, 11, 1, 11, '6').rect(1, 21, 30, 1, '6');
  for (const x of [5, 9, 13]) c.rect(x, 14, 2, 5, '6');
  c.rect(19, 13, 9, 7, '6').rect(20, 14, 8, 6, '7');
  return c.text();
}

const rackFrames = [0, 1].map((f) => outlined(rackArt(f)));
const doubleFrames = [0, 1].map((f) => outlined(doubleRackArt(f)));
const pressFrames = [0, 4, 8, 8, 4, 0].map((d) => outlined(pressArt(d)));
const front = { front: { dx: 0, dy: 1 } };

const runOpen: Record<string, OpenSide[]> = { conveyor: ['left', 'right'], 'conveyor-left': ['right'], 'conveyor-right': ['left'] };
function conveyor(id: string, end?: 'left' | 'right'): PropDef {
  const frames: Sprite[] = [0, 1, 2, 3].map((f) => outlinedOpen(conveyorArt(f, end), runOpen[id]!));
  return { id, sprite: frames[0]!, anim: { frames, fps: 8 }, footprint: { w: 1, h: 1 }, castHeight: 18 };
}

/** Server racks, the press, the conveyor run and the control desk. */
export const techProps: Record<string, PropDef> = {
  'server-rack': {
    id: 'server-rack',
    sprite: rackFrames[0]!,
    anim: { frames: rackFrames, fps: 2 },
    emissive: glow(rackArt(0), lightGlow),
    footprint: { w: 1, h: 1 },
    lights: [{ dx: 8, dy: -18, radius: 20, slot: 'sky.2', ground: false }],
    places: front,
  },
  'server-rack-double': {
    id: 'server-rack-double',
    sprite: doubleFrames[0]!,
    anim: { frames: doubleFrames, fps: 2 },
    emissive: glow(doubleRackArt(0), lightGlow),
    footprint: { w: 2, h: 1 },
    lights: [{ dx: 16, dy: -18, radius: 26, slot: 'sky.2', ground: false }],
    places: front,
  },
  'stamping-press': { id: 'stamping-press', sprite: pressFrames[0]!, anim: { frames: pressFrames, fps: 4 }, footprint: { w: 2, h: 1 }, places: front },
  conveyor: conveyor('conveyor'),
  'conveyor-left': conveyor('conveyor-left', 'left'),
  'conveyor-right': conveyor('conveyor-right', 'right'),
  'control-desk': {
    id: 'control-desk',
    sprite: outlined(controlDeskArt()),
    emissive: glow(controlDeskArt(), { y: 'z', q: 'r', j: 'j', f: 'f' }),
    footprint: { w: 2, h: 1 },
    lights: [{ dx: 8, dy: -18, radius: 22, slot: 'ochre.2', ground: false }],
    places: { behind: { dx: 0, dy: -1 }, front: { dx: 0, dy: 1 } },
  },
};

/** Where the pieces of the conveyor leave their outline open, to join the next piece. */
export const techOpenSides: Record<string, OpenSide[]> = runOpen;
