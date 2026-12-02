// The surgery and the bathroom: a white iron bed, a folding screen, a medicine cabinet
// and a mirror for the wall, and a bathtub on brass feet.
import type { PropDef } from '../../core/types';
import { Canvas, outlined } from './draw';

/** White enamel: `steel.5`, `steel.4`, `steel.3`. */
const ENAMEL = ['5', '4', '3'] as const;

// The surgery bed, head to the wall: a white iron frame, a pillow on a white sheet, and a
// pale blue blanket with a green cross folded over the foot.
function surgeryBedArt(): string {
  const c = new Canvas(16, 40);
  c.rect(2, 1, 12, 1, '5').rect(1, 2, 14, 4, '4').rect(14, 2, 1, 4, '3').rect(1, 6, 14, 1, '3').rect(1, 7, 14, 1, '0');
  for (const x of [4, 8, 11]) c.rect(x, 3, 1, 3, '3');
  c.rect(1, 8, 1, 25, '4').rect(14, 8, 1, 25, '3');
  c.rect(2, 8, 12, 14, '5').rect(3, 9, 10, 3, 'c').rect(3, 12, 10, 1, 'b').rect(2, 20, 12, 1, '4');
  c.rect(2, 21, 12, 10, 'f').rect(13, 21, 1, 10, '9').rect(2, 21, 12, 1, '5');
  c.rect(7, 23, 2, 6, 'h').rect(5, 25, 6, 2, 'h');
  c.rect(2, 31, 12, 2, '9');
  c.box(1, 33, 14, 1, 3, ENAMEL);
  c.rect(1, 37, 2, 2, '3').rect(13, 37, 2, 2, '2');
  return c.text();
}

// A folding screen of three panels, the middle one standing a little forward: wooden
// frames, white cloth with a pale blue band, short legs.
function screenArt(): string {
  const c = new Canvas(32, 34);
  const panel = (x: number, y: number) => {
    c.rect(x, y, 10, 28, 'v').rect(x, y, 1, 28, 'w').rect(x + 9, y, 1, 28, 'u').rect(x + 1, y, 8, 1, 'w');
    c.rect(x + 1, y + 2, 8, 22, 'c').rect(x + 8, y + 2, 1, 22, 'b').rect(x + 1, y + 2, 8, 1, 'b');
    c.rect(x + 1, y + 5, 7, 2, 'f').rect(x + 1, y + 20, 7, 2, 'f');
    c.rect(x + 1, y + 26, 8, 2, '.');
  };
  panel(1, 2);
  panel(21, 2);
  panel(11, 5);
  return c.text();
}

// A medicine cabinet on the wall: a white box with one door, a green cross on it.
function cabinetArt(): string {
  const c = new Canvas(16, 32);
  c.rect(1, 5, 14, 2, '5').rect(14, 5, 1, 2, '4').rect(2, 7, 12, 1, '3');
  c.rect(2, 8, 12, 15, '5').rect(13, 8, 1, 15, '4').rect(2, 22, 12, 1, '4');
  c.rect(3, 9, 10, 12, '4').rect(4, 10, 9, 11, '5');
  c.rect(7, 12, 2, 7, 'h').rect(5, 14, 6, 3, 'h').rect(8, 12, 1, 7, 'g').rect(5, 16, 6, 1, 'g');
  c.px(12, 15, '2');
  return c.text();
}

// An oval mirror in a gilt frame: pale glass with a glint on the upper left.
function mirrorArt(): string {
  const c = new Canvas(16, 32);
  c.stamp(`
    ...rqqqqq...
    ..qffffffp..
    .qff5fffffp.
    .qf5ffffffp.
    rff5fffffffp
    qfffffffff9p
    qfffffffff9p
    qfffffffff9p
    qffffffff99p
    qffffffff99p
    .qffffff99p.
    .qfffff999p.
    ..q999999p..
    ...pppppp...
  `, 2, 6);
  return c.text();
}

/** One row of an ellipse centred on [cx, cy]: its left end and its length, or null outside. */
function span(cx: number, cy: number, rx: number, ry: number, y: number): [number, number] | null {
  const t = (y - cy) / ry;
  if (Math.abs(t) > 1) return null;
  const half = Math.round(rx * Math.sqrt(1 - t * t));
  return half > 0 ? [Math.round(cx - half), half * 2] : null;
}

// A bathtub: a white enamel tub seen from above and in front, water inside its oval rim,
// a tap at the right end, four brass feet.
function bathtubArt(): string {
  const c = new Canvas(32, 24);
  // the body under the rim, narrowing to the feet
  for (let y = 8; y <= 19; y++) {
    const inset = y < 16 ? 1 : y - 14;
    c.rect(inset, y, 32 - inset * 2, 1, '5').rect(32 - inset - 3, y, 3, 1, '4');
  }
  c.rect(6, 19, 20, 1, '4');
  // the rim, a line of shade under it, and the water
  for (let y = 4; y <= 13; y++) {
    const under = span(16, 9, 15, 4.4, y);
    if (under) c.rect(under[0], y, under[1], 1, '4');
  }
  for (let y = 3; y <= 12; y++) {
    const rim = span(16, 7.5, 15, 4.4, y);
    if (rim) c.rect(rim[0], y, rim[1], 1, '5');
    const water = span(16, 7.5, 12, 2.6, y);
    if (water) c.rect(water[0], y, water[1], 1, y < 6 ? '9' : 'f');
  }
  c.rect(9, 9, 4, 1, '5');
  // the tap and the feet
  c.rect(24, 1, 2, 5, '3').rect(25, 1, 1, 5, '2').rect(21, 1, 4, 2, '3').rect(21, 3, 2, 1, '2');
  c.rect(4, 20, 3, 3, 'q').rect(6, 20, 1, 3, 'p').rect(25, 20, 3, 3, 'q').rect(27, 20, 1, 3, 'p');
  return c.text();
}

/** A prop on the back wall: no footprint, no cast shadow. */
const onWall = (id: string, art: string): PropDef => ({ id, sprite: outlined(art), castHeight: 0 });

/** The surgery and the bathroom. */
export const clinicProps: Record<string, PropDef> = {
  'surgery-bed': { id: 'surgery-bed', sprite: outlined(surgeryBedArt()), footprint: { w: 1, h: 2 }, places: { side: { dx: 1, dy: 0 } } },
  'folding-screen': { id: 'folding-screen', sprite: outlined(screenArt()), footprint: { w: 2, h: 1 } },
  'medicine-cabinet': onWall('medicine-cabinet', cabinetArt()),
  'wall-mirror': onWall('wall-mirror', mirrorArt()),
  bathtub: { id: 'bathtub', sprite: outlined(bathtubArt()), footprint: { w: 2, h: 1 }, places: { front: { dx: 0, dy: 1 } } },
};
