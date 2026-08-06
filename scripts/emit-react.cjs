const fs = require('node:fs');
const path = require('node:path');
const { transform } = require('@svgr/core');
const { injectReactUniqueIds } = require('./inject-unique-ids.cjs');
const { toComponentName } = require('./svg-utils.cjs');

/** Общие опции SVGR (без svgo — оптимизация уже в optimize-svg). */
const svgrConfig = {
  typescript: true,
  jsxRuntime: 'automatic',
  exportType: 'default',
  titleProp: true,
  svgProps: {
    // Иконка декоративна, пока ей не передали title; со скринридером её озвучивает
    // именно <title>, поэтому aria-hidden в этом случае надо снимать.
    'aria-hidden': '{title ? undefined : true}',
    role: "{title ? 'img' : undefined}",
  },
  svgo: false,
  prettier: false,
  plugins: ['@svgr/plugin-jsx'],
};

/**
 * @param {string} optimizedSvg
 * @param {string} outDir
 * @param {string} sourceFileName например home-icon.svg
 */
async function emitReactIcon(optimizedSvg, outDir, sourceFileName) {
  const componentName = toComponentName(sourceFileName);
  const code = await transform(optimizedSvg, svgrConfig, {
    componentName,
    filePath: sourceFileName,
  });

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `${componentName}.tsx`), `${injectReactUniqueIds(code)}\n`);
  return componentName;
}

module.exports = { emitReactIcon, svgrConfig };
