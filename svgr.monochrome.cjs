const base = require('./scripts/svgr-base.cjs');

/**
 * Иконки интерфейса: цвет наследуется от текста (currentColor), размер задаётся
 * пропсами width / height. Экспорт Figma обычно приезжает с чёрной или белой
 * заливкой — подменяем её на currentColor прямо при генерации, чтобы не править
 * ассет руками.
 */
module.exports = {
  ...base,
  replaceAttrValues: {
    '#000': 'currentColor',
    '#000000': 'currentColor',
    '#fff': 'currentColor',
    '#ffffff': 'currentColor',
  },
};
