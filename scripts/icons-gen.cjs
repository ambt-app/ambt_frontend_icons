#!/usr/bin/env node
/**
 * Оркестратор генерации: assets → optimize → React TSX + Vue SFC + баррели.
 * Руками src/react/icons и src/vue/icons не правятся.
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const { optimizeSvg } = require('./optimize-svg.cjs');
const { emitReactIcon } = require('./emit-react.cjs');
const { emitVueIcon } = require('./emit-vue.cjs');
const { writeBarrel } = require('./write-barrel.cjs');

const ROOT = path.resolve(__dirname, '..');
const REACT_ICONS = path.join(ROOT, 'src/react/icons');
const VUE_ICONS = path.join(ROOT, 'src/vue/icons');

/** @type {Array<{ set: 'monochrome' | 'brand', dir: string }>} */
const SETS = [
  { set: 'monochrome', dir: path.join(ROOT, 'src/assets/monochrome') },
  { set: 'brand', dir: path.join(ROOT, 'src/assets/brand') },
];

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

async function main() {
  cleanDir(REACT_ICONS);
  cleanDir(VUE_ICONS);

  for (const { set, dir } of SETS) {
    const files = fs
      .readdirSync(dir)
      .filter((name) => name.endsWith('.svg'))
      .sort();

    for (const fileName of files) {
      const filePath = path.join(dir, fileName);
      const raw = fs.readFileSync(filePath, 'utf8');
      const optimized = optimizeSvg(raw, filePath, set);

      await emitReactIcon(optimized, REACT_ICONS, fileName);
      emitVueIcon(optimized, VUE_ICONS, fileName);
    }
  }

  writeBarrel(REACT_ICONS, 'tsx');
  writeBarrel(VUE_ICONS, 'vue');

  // Публичные входы фреймворков — тонкие реэкспорты баррелей.
  fs.writeFileSync(
    path.join(ROOT, 'src/react/index.ts'),
    `// Публичный API React-входа: \`@ambt-app/icons/react\`.\n// Содержимое ./icons генерируется из src/assets — руками не правится.\nexport * from './icons';\n`,
  );
  fs.writeFileSync(
    path.join(ROOT, 'src/vue/index.ts'),
    `// Публичный API Vue-входа: \`@ambt-app/icons/vue\`.\n// Содержимое ./icons генерируется из src/assets — руками не правится.\nexport * from './icons';\n`,
  );

  execSync(
    'pnpm exec biome check --write --no-errors-on-unmatched src/react src/vue/index.ts src/vue/icons/index.ts',
    {
      cwd: ROOT,
      stdio: 'inherit',
    },
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
