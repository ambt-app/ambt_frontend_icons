import { pluginReact } from '@rsbuild/plugin-react';
import { defineConfig } from '@rslib/core';

export default defineConfig({
  source: {
    // Bundleless: точки входа задаются glob'ом, каждый файл src → свой файл dist.
    // Из сборки выкидываем исходные .svg (их читает только SVGR), тесты и стори.
    entry: {
      index: ['./src/**', '!./src/assets/**', '!./src/**/__tests__/**', '!./src/**/*.stories.tsx'],
    },
    // Отдельный tsconfig со «srcDir = src»: иначе tsc берёт общий корень вместе с
    // test/ и конфигами, и декларации уезжают в dist/src.
    tsconfigPath: './tsconfig.build.json',
  },
  lib: [
    {
      format: 'esm',
      // Файл на иконку вместо одного бандла: вместе с sideEffects: false это даёт
      // tree-shaking — потребитель двух иконок не тащит все шесть.
      bundle: false,
      // Bundleless-декларации: структура dist повторяет src, точка входа — dist/index.d.ts.
      dts: true,
      // autoExternal в ESM по умолчанию выносит peerDependencies наружу,
      // так что react в бандл не попадает.
    },
  ],
  output: {
    target: 'web',
  },
  plugins: [pluginReact()],
});
