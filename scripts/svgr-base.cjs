// Общая часть обоих конфигов SVGR (monochrome / brand).
// Живёт отдельным файлом, чтобы наборы отличались ровно одной опцией — цветом.

/**
 * Плагины svgo. preset-default трогаем точечно:
 * - removeViewBox: false — без viewBox иконка перестаёт масштабироваться;
 * - prefixIds — статический префикс по имени файла вместо рантайм-useId(),
 *   благодаря чему id внутри clipPath / filter / gradient не пересекаются между иконками.
 */
const svgoConfig = {
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          removeViewBox: false,
        },
      },
    },
    'prefixIds',
  ],
};

/** @type {import('@svgr/core').Config} */
const base = {
  typescript: true,
  jsxRuntime: 'automatic',
  exportType: 'default',
  // title / titleId вместо ручного <title> + role="img" в исходных компонентах.
  titleProp: true,
  svgProps: {
    // Иконка декоративна, пока ей не передали title; со скринридером её озвучивает
    // именно <title>, поэтому aria-hidden в этом случае надо снимать.
    'aria-hidden': '{title ? undefined : true}',
    role: "{title ? 'img' : undefined}",
  },
  svgo: true,
  svgoConfig,
  // Форматирует Biome (шаг biome check --write в icons:gen), отдельный prettier не нужен.
  prettier: false,
};

module.exports = base;
