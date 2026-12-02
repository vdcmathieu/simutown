/**
 * A small painting kit for the works of the industrial pack. A building is too big to type
 * as a grid, so it is painted with rectangles on the day and glow canvases of the building
 * kit (`Layers`), and closed at the end by an ink outline drawn round everything painted.
 */
import type { Slot } from '../../core/palette';
import { slotIndex } from '../../core/palette';
import type { Sprite } from '../../core/sprite';
import { TILE, type LightDef, type PropDef } from '../../core/types';
import { done, INK, Layers, rect, type Part } from '../buildings/canvas';

/** Three tones of one painted material: its seams and shade, its face, its lit edge. */
export interface Tones {
  shade: Slot;
  base: Slot;
  light: Slot;
}

/** The paints of the pack. Teal has two tones only, so its lit edge is its base. */
export const PAINT = {
  teal: { shade: 'teal.0', base: 'teal.1', light: 'teal.1' },
  blue: { shade: 'sky.0', base: 'sky.1', light: 'sky.2' },
  red: { shade: 'brick.0', base: 'brick.1', light: 'brick.2' },
  yellow: { shade: 'ochre.1', base: 'ochre.2', light: 'ochre.3' },
  concrete: { shade: 'steel.3', base: 'steel.4', light: 'steel.5' },
  plaster: { shade: 'cream.1', base: 'cream.2', light: 'cream.2' },
  brick: { shade: 'brick.1', base: 'brick.2', light: 'brick.2' },
} satisfies Record<string, Tones>;

/** The name of a paint. */
export type PaintName = keyof typeof PAINT;

/** A building being painted: `W` x `H` pixels, the base line on the last row. */
export class Works {
  readonly l: Layers;
  readonly W: number;
  readonly H: number;
  readonly lights: LightDef[] = [];

  constructor(tiles: number, h: number) {
    this.W = tiles * TILE;
    this.H = h;
    this.l = new Layers(this.W, h);
  }

  /** Fill a rectangle on the day canvas. Whatever glowed under it stops glowing. */
  rect(slot: Slot, x: number, y: number, w: number, h: number): void {
    rect(this.l.day, slot, x, y, w, h);
    for (let cy = Math.max(0, y); cy < Math.min(this.H, y + h); cy++) {
      for (let cx = Math.max(0, x); cx < Math.min(this.W, x + w); cx++) this.l.glow.px[cy * this.W + cx] = 0;
    }
  }

  /** An ink rectangle: a line between two parts. */
  ink(x: number, y: number, w: number, h: number): void {
    this.rect(INK, x, y, w, h);
  }

  /** One pixel on the day canvas. */
  dot(slot: Slot, x: number, y: number): void {
    this.rect(slot, x, y, 1, 1);
  }

  /** A filled ellipse inside the box (x, y, w, h). */
  ellipse(slot: Slot, x: number, y: number, w: number, h: number): void {
    for (let py = 0; py < h; py++) {
      for (let px = 0; px < w; px++) {
        const dx = (px + 0.5 - w / 2) / (w / 2);
        const dy = (py + 0.5 - h / 2) / (h / 2);
        if (dx * dx + dy * dy <= 1) this.dot(slot, x + px, y + py);
      }
    }
  }

  /** Repaint every pixel of slot `from` inside a rectangle as `to`: a band of light or shade on a curved face. */
  tint(from: Slot, to: Slot, x: number, y: number, w: number, h: number): void {
    const [a, b] = [slotIndex(from), slotIndex(to)];
    const { px } = this.l.day;
    for (let cy = Math.max(0, y); cy < Math.min(this.H, y + h); cy++) {
      for (let cx = Math.max(0, x); cx < Math.min(this.W, x + w); cx++) if (px[cy * this.W + cx] === a) px[cy * this.W + cx] = b;
    }
  }

  /** Paint a rectangle on the glow canvas only: what lights up there at dusk. */
  glow(slot: Slot, x: number, y: number, w: number, h: number): void {
    rect(this.l.glow, slot, x, y, w, h);
  }

  /** Paste a piece drawn as a text grid (or a kit part with its own lit look). */
  put(part: Part | Sprite, x: number, y: number, lit = true): void {
    this.l.put(part, x, y, lit);
  }

  /**
   * A band of glass: sky.1 with a sky.0 shadow along its top, mullions in `mullion` every
   * `pane` pixels and a few glints on a slant. `lit` lists the panes that are lit at dusk.
   */
  glass(x: number, y: number, w: number, h: number, mullion: Slot, pane = 8, lit: number[] = []): void {
    this.rect('sky.1', x, y, w, h);
    this.rect('sky.0', x, y, w, 1);
    const panes = Math.ceil(w / pane);
    for (let i = 0; i < panes; i++) {
      const px = x + i * pane;
      const pw = Math.min(pane - 1, x + w - px);
      // a glint on every third pane, never on all of them
      if (i % 3 === 1 && pw >= 4 && h >= 5) {
        this.dot('sky.2', px + 1, y + 3);
        this.dot('sky.2', px + 2, y + 2);
      }
      if (lit.includes(i)) {
        this.glow('ochre.2', px, y, pw, h);
        if (pw > 2 && h > 3) this.glow('ochre.3', px + 1, y + 2, pw - 2, h - 3);
      }
      if (px + pane - 1 < x + w) this.rect(mullion, px + pane - 1, y, 1, h);
    }
  }

  /** A light, in pixels from the top-left corner of the canvas. */
  light(x: number, y: number, radius: number, more: Partial<LightDef> = {}): void {
    this.lights.push({ dx: x, dy: y - this.H, radius, slot: 'ochre.2', ...more });
  }

  /** Close the picture: every empty pixel beside a painted one becomes ink. */
  outline(): void {
    const { px } = this.l.day;
    const ink = slotIndex(INK);
    const at = (x: number, y: number): number => (x < 0 || y < 0 || x >= this.W || y >= this.H ? 0 : px[y * this.W + x]!);
    const edge: number[] = [];
    for (let y = 0; y < this.H; y++) {
      for (let x = 0; x < this.W; x++) {
        if (at(x, y) !== 0) continue;
        const near = [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)];
        if (near.some((v) => v !== 0 && v !== ink)) edge.push(y * this.W + x);
      }
    }
    for (const i of edge) px[i] = ink;
  }

  /** The picture as it is, without an outline: for smoke and other things that carry no ink. */
  plain(): Sprite {
    return done(this.l.day, [0, this.H]);
  }

  /** Outline the picture and return it as a prop anchored at its bottom-left corner. */
  finish(id: string, more: Partial<PropDef> = {}): PropDef {
    this.outline();
    const anchor = [0, this.H] as const;
    const lit = this.l.glow.px.some((v) => v !== 0);
    return {
      id,
      sprite: done(this.l.day, anchor),
      ...(lit ? { emissive: done(this.l.glow, anchor) } : {}),
      ...(this.lights.length ? { lights: this.lights } : {}),
      ...more,
    };
  }
}
