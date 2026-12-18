import { compileTheme, daylight, lutRgb } from '../core/palette';
import { Surface } from '../core/surface';
import type { ComparisonFrame, ComparisonPanel, Renderer } from '../core/types';
import { art as builtinArt } from '../art';
import { fit } from './graphics';
import { drawText } from '../ui';
import type { RendererOpts } from './index';

/** Compose two views without resizing any pixels. Reuse each town renderer and panel buffer. */
export function comparisonRenderer(make: (town: ComparisonPanel['town'], opts: RendererOpts) => Renderer, opts: RendererOpts) {
  const lut = compileTheme(opts.theme ?? daylight);
  const ink = lutRgb(lut, 'steel.0');
  function side() {
    let source: Pick<ComparisonPanel, 'art' | 'town'> | undefined;
    let renderer: Renderer;
    let buffer: Surface;
    return ({ state, town, art, label }: ComparisonPanel, out: Surface, x: number, width: number) => {
      if (!source || source.town !== town || source.art !== art) {
        renderer = make(town, { ...opts, art: opts.art ?? art });
        source = { town, art };
      }
      const font = (opts.art ?? art ?? builtinArt).font;
      const top = font.height + 10;
      const height = out.h - top;
      if (width <= 0 || height <= 0) return;
      if (!buffer || buffer.w !== width || buffer.h !== height) buffer = new Surface(width, height);
      renderer.render(state, buffer);
      out.draw(buffer, x, top);
      drawText(out, lut, fit(label, width - 14, font), x + Math.floor(width / 2), 4, { slot: 'cream.2', align: 'center' }, { font });
      out.rect(x, top - 2, width, 2, lutRgb(lut, x === 0 ? 'ochre.2' : 'teal.1'));
      if (state.fade) out.rect(x, 0, width, top, [...ink, Math.round(255 * state.fade)]);
    };
  }
  const left = side();
  const right = side();
  return (pair: ComparisonFrame, out: Surface) => {
    const mid = Math.floor(out.w / 2);
    out.clear(ink);
    left(pair.left, out, 0, mid - 1);
    right(pair.right, out, mid + 1, out.w - mid - 1);
  };
}
