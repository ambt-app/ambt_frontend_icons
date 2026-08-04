import { mergeRsbuildConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import type { StorybookConfig } from 'storybook-react-rsbuild';

const config: StorybookConfig = {
  stories: ['../src/react/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: 'storybook-react-rsbuild',
    options: {},
  },
  core: {
    // Storybook валидирует заголовок Host; за обратным прокси доменное имя нужно разрешить явно.
    allowedHosts: ['icons.ambt.dev'],
  },
  rsbuildFinal: (rsbuildConfig) =>
    mergeRsbuildConfig(rsbuildConfig, {
      // Без pluginReact SWC компилирует JSX в classic React.createElement,
      // а в сторис React не импортирован (jsx: react-jsx) → ReferenceError.
      plugins: [pluginReact()],
    }),
};

export default config;
