const { optimize } = require('svgo');

/**
 * Плагины svgo. preset-default трогаем точечно:
 * - removeViewBox: false — без viewBox иконка перестаёт масштабироваться;
 * - prefixIds — статический префикс по имени файла (разные иконки не делят id).
 *   Уникальность между инстансами одной иконки — useId в emit-react / emit-vue.
 */
const svgoPlugins = [
  {
    name: 'preset-default',
    params: {
      overrides: {
        removeViewBox: false,
      },
    },
  },
  'prefixIds',
];

/** Подмена заливок Figma-экспорта на currentColor для набора monochrome. */
const MONOCHROME_COLOR_MAP = {
  '#000': 'currentColor',
  '#000000': 'currentColor',
  '#fff': 'currentColor',
  '#ffffff': 'currentColor',
  // Серый штрих из Figma Icons canvas (Icon / *).
  '#9e9eb0': 'currentColor',
};

/**
 * @param {string} svg
 * @param {string} filePath путь к исходному .svg (нужен prefixIds)
 * @param {'monochrome' | 'brand'} set
 * @returns {string}
 */
function optimizeSvg(svg, filePath, set) {
  let input = svg;
  if (set === 'monochrome') {
    // Как прежний SVGR replaceAttrValues: точные литералы Figma-экспорта.
    for (const [from, to] of Object.entries(MONOCHROME_COLOR_MAP)) {
      const re = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      input = input.replace(re, to);
    }
  }

  const result = optimize(input, {
    path: filePath,
    multipass: true,
    plugins: svgoPlugins,
  });

  if ('data' in result) {
    return result.data;
  }
  throw new Error(`svgo failed for ${filePath}: ${result.error ?? 'unknown error'}`);
}

module.exports = { optimizeSvg, svgoPlugins };
