const base = require('./scripts/svgr-base.cjs');

/**
 * Брендовые иконки (логотип, свечение, кнопки OAuth): фирменные цвета и градиенты
 * трогать нельзя, поэтому никакого replaceAttrValues — набор отличается от
 * monochrome именно этим.
 */
module.exports = { ...base };
