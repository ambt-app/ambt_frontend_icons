const fs = require('node:fs');
const path = require('node:path');

/**
 * Баррель src/icons/index.ts с именованными экспортами — публичный API пакета
 * (`import { HomeIcon } from '@ambt-app/icons'`).
 *
 * SVGR отдаёт в шаблон только файлы текущего запуска, а генерация идёт двумя
 * проходами (monochrome, затем brand). Поэтому список собираем по каталогу
 * назначения: к моменту второго прохода там уже лежат все компоненты, а
 * icons:gen перед стартом чистит каталог, так что мусор из прошлых имён не осядет.
 *
 * @param {{ path: string }[]} filePaths
 */
function indexTemplate(filePaths) {
  const outDir = path.dirname(filePaths[0].path);
  const exports = fs
    .readdirSync(outDir)
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => path.basename(file, '.tsx'))
    .sort()
    .map((name) => `export { default as ${name} } from './${name}';`);

  return `${exports.join('\n')}\n`;
}

module.exports = indexTemplate;
