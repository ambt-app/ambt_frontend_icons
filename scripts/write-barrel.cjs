const fs = require('node:fs');
const path = require('node:path');

/**
 * Баррель с именованными экспортами для каталога иконок.
 * @param {string} outDir
 * @param {'tsx' | 'vue'} kind
 */
function writeBarrel(outDir, kind) {
  const ext = kind === 'vue' ? '.vue' : '.tsx';
  const importExt = kind === 'vue' ? '.vue' : '';
  const names = fs
    .readdirSync(outDir)
    .filter((file) => file.endsWith(ext))
    .map((file) => path.basename(file, ext))
    .sort();

  const lines = names.map((name) => `export { default as ${name} } from './${name}${importExt}';`);
  fs.writeFileSync(path.join(outDir, 'index.ts'), `${lines.join('\n')}\n`);
  return names;
}

module.exports = { writeBarrel };
