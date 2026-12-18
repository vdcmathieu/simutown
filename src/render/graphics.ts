/** Numeric overlays, drawn at screen resolution for consistent readability at every zoom. */
import { type Lut, lutRgb } from '../core/palette';
import type { Surface } from '../core/surface';
import type { BitmapFont, Graphic } from '../core/types';
import { drawText, lineWidth } from '../ui';

type Chart = Extract<Graphic, { kind: 'chart' }>;
type Tag = Exclude<Graphic, Chart>;

// A one-pixel, cut-corner ink outline around a paper card.
function card(out: Surface, lut: Lut, x: number, y: number, w: number, h: number) {
  const ink = lutRgb(lut, 'steel.0');
  const paper = lutRgb(lut, 'cream.2');
  out.rect(x + 2, y, w - 4, h, ink);
  out.rect(x, y + 2, w, h - 4, ink);
  out.rect(x + 1, y + 1, w - 2, h - 2, ink);
  out.rect(x + 2, y + 1, w - 4, h - 2, paper);
  out.rect(x + 1, y + 2, w - 2, h - 4, paper);
}

/** Fit a single line of text in an overlay. */
export function fit(text: string, width: number, font: BitmapFont) {
  if (lineWidth(text, font) <= width) return text;
  let prefix = '';
  for (const ch of text) {
    if (lineWidth(prefix + ch + '…', font) > width) break;
    prefix += ch;
  }
  return prefix + '…';
}

/** Draw above the point and return the height reserved for the next overlay in the stack. */
export function drawReadout(out: Surface, lut: Lut, font: BitmapFont, g: Tag, cx: number, bottom: number): number {
  const meter = g.kind === 'meter';
  const value = meter ? '' : String(g.value);
  const numberWidth = lineWidth(value, font);
  const label = fit(g.label ?? '', out.w - 30 - numberWidth, font);
  const textWidth = lineWidth(label, font) + (label && value ? 5 : 0) + numberWidth;
  const w = Math.max(meter ? 38 : 20, textWidth + (meter ? 10 : 16));
  const h = (textWidth ? font.height + 4 : 0) + (meter ? 10 : 0);
  const x = Math.max(3, Math.min(out.w - w - 3, cx - Math.floor(w / 2)));
  const y = Math.max(3, bottom - h);
  const colour = lutRgb(lut, g.slot);
  const ink = lutRgb(lut, 'steel.0');
  card(out, lut, x, y, w, h);
  if (meter) {
    drawText(out, lut, label, x + Math.floor(w / 2), y + 2, { align: 'center' }, { font });
    const bar = y + h - 8;
    out.rect(x + 3, bar, w - 6, 6, ink);
    out.rect(x + 4, bar + 1, w - 8, 4, lutRgb(lut, 'steel.4'));
    out.rect(x + 4, bar + 1, Math.round((w - 8) * g.value), 4, colour);
  } else {
    out.rect(x + 3, y + 3, 4, h - 6, ink);
    out.rect(x + 4, y + 4, 2, h - 8, colour);
    drawText(out, lut, label, x + 10, y + 2, {}, { font });
    drawText(out, lut, value, x + w - 5, y + 2, { align: 'right' }, { font });
  }
  return h;
}

/** Plot equally spaced samples on a zero-based axis, with the current value at top right. */
export function drawChart(out: Surface, lut: Lut, font: BitmapFont, g: Chart): void {
  if (!g.values.length || !(g.max > 0)) return;
  const w = 106;
  const h = 40 + font.height;
  const x = g.corner.endsWith('left') ? 6 : out.w - w - 6;
  // Leave two lines of narration below bottom charts.
  const y = g.corner.startsWith('top') ? 6 : out.h - h - 20 - 2 * font.height;
  const colour = lutRgb(lut, g.slot);
  const ink = lutRgb(lut, 'steel.0');
  const last = g.values.at(-1)!;
  const current = lineWidth(String(last), font) > 54 ? last.toExponential(2) : String(last);
  const label = fit(g.label, w - 18 - lineWidth(current, font), font);
  card(out, lut, x, y, w, h);
  drawText(out, lut, label, x + 5, y + 2, {}, { font });
  drawText(out, lut, current, x + w - 5, y + 2, { align: 'right' }, { font });

  const base = y + h - 6;
  const top = lineWidth(String(g.max), font) > 28 ? g.max.toExponential(1) : String(g.max);
  const start = x + 10 + lineWidth(top, font);
  const width = x + w - start - 7;
  const height = 28;
  drawText(out, lut, top, start - 5, base - height - 3, { align: 'right' }, { font });
  drawText(out, lut, '0', start - 5, base + 4 - font.height, { align: 'right' }, { font });
  out.rect(start - 2, base - height - 2, width + 5, height + 5, ink);
  for (let row = 0; row <= height; row += height / 2) {
    for (let col = 0; col <= width; col += 4) {
      out.rect(start + col, base - row, 2, 1, lutRgb(lut, 'steel.1'));
    }
  }
  const point = (index: number) => ({
    x: start + Math.round(index * width / Math.max(1, g.values.length - 1)),
    y: base - Math.round(Math.min(1, Math.max(0, g.values[index]! / g.max)) * height),
  });
  let prev = point(0);
  for (let i = 1; i < g.values.length; i++) {
    const next = point(i);
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const steps = Math.max(1, dx, Math.abs(dy));
    for (let j = 0; j <= steps; j++) {
      out.rect(prev.x + Math.round(dx * j / steps), prev.y + Math.round(dy * j / steps), 2, 2, colour);
    }
    prev = next;
  }
  if (g.values.length <= 12) {
    for (let i = 0; i < g.values.length - 1; i++) {
      const p = point(i);
      out.rect(p.x - 1, p.y - 1, 4, 4, colour);
    }
  }
  out.rect(prev.x - 1, prev.y - 1, 4, 4, lutRgb(lut, 'cream.2'));
  out.rect(prev.x, prev.y, 2, 2, colour);
}
