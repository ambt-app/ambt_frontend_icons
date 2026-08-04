const path = require('node:path');

/**
 * `home-icon.svg` → `HomeIcon` (kebab + суффикс -icon → PascalCase).
 * @param {string} fileName
 */
function toComponentName(fileName) {
  return path
    .basename(fileName, '.svg')
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

/**
 * Разбирает корневой `<svg …>…</svg>` на атрибуты и детей.
 * @param {string} svg
 * @returns {{ attrs: Record<string, string>, children: string }}
 */
function splitSvg(svg) {
  const trimmed = svg.trim();
  const openMatch = trimmed.match(/^<svg(\s[^>]*)?>/i);
  if (!openMatch) {
    throw new Error('optimize output is not a root <svg> element');
  }
  if (!trimmed.endsWith('</svg>')) {
    throw new Error('optimize output is missing closing </svg>');
  }

  const openTag = openMatch[0];
  const attrString = openMatch[1] ?? '';
  const children = trimmed.slice(openTag.length, trimmed.length - '</svg>'.length).trim();

  /** @type {Record<string, string>} */
  const attrs = {};
  const attrRe = /([:@A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  for (const match of attrString.matchAll(attrRe)) {
    const name = match[1];
    const value = match[2] ?? match[3] ?? '';
    attrs[name] = value;
  }

  return { attrs, children };
}

/**
 * Сериализует атрибуты SVG для Vue-шаблона (статические строковые).
 * @param {Record<string, string>} attrs
 */
function formatVueStaticAttrs(attrs) {
  return Object.entries(attrs)
    .map(([name, value]) => `  ${name}="${value.replace(/"/g, '&quot;')}"`)
    .join('\n');
}

module.exports = { toComponentName, splitSvg, formatVueStaticAttrs };
