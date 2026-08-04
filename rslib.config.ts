import { pluginReact } from '@rsbuild/plugin-react';
import { pluginVue } from '@rsbuild/plugin-vue';
import { defineConfig } from '@rslib/core';

export default defineConfig({
  source: {
    // Bundleless: структура dist повторяет src/{react,vue}.
    // Ассеты читает только codegen; тесты и стори в пакет не входят.
    entry: {
      index: [
        './src/react/**',
        './src/vue/**',
        '!./src/**/__tests__/**',
        '!./src/**/*.stories.tsx',
        '!./src/**/*.stories.ts',
      ],
    },
    // Отдельный tsconfig со «srcDir = src»: иначе tsc берёт общий корень вместе с
    // test/ и конфигами, и декларации уезжают в dist/src.
    // dts для .vue эмитит vue-tsc (см. tsconfig.vue-dts.json) — rslib lib.dts
    // SFC не умеет, поэтому dts: false ниже.
    tsconfigPath: './tsconfig.build.json',
  },
  lib: [
    {
      format: 'esm',
      // Файл на иконку вместо одного бандла: вместе с sideEffects: false это даёт
      // tree-shaking — потребитель двух иконок не тащит все шесть.
      bundle: false,
      dts: false,
      // autoExternal в ESM по умолчанию выносит peerDependencies наружу,
      // так что react / vue в бандл не попадают.
    },
  ],
  output: {
    target: 'web',
  },
  plugins: [pluginReact(), pluginVue()],
});
