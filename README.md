# @ambt-app/icons

Иконки приложений AMBT: React-компоненты, сгенерированные из `.svg`.
Собирается [Rslib](https://rslib.rs) в bundleless-режиме, витрина — Storybook на Rsbuild.

## Установка

Пакет публикуется в GitHub Packages. В project `.npmrc` достаточно скоупа:

```ini
@ambt-app:registry=https://npm.pkg.github.com
```

Токен (`read:packages`) — **не** в project `.npmrc`: pnpm ≥11.5.3 не
раскрывает `${NODE_AUTH_TOKEN}` в credentials из репозиторного файла. Положите
auth в user-level конфиг:

```bash
pnpm config set "//npm.pkg.github.com/:_authToken" "$NODE_AUTH_TOKEN"
```

```bash
pnpm add @ambt-app/icons
```

```tsx
import { HomeIcon, MarkIcon } from '@ambt-app/icons';

<HomeIcon width={20} height={20} />  // цвет наследуется от текста
<MarkIcon title="Ambit" />           // доступное имя для скринридера
```

`react` — единственная peer-зависимость. Своего CSS пакет не везёт: брендовые
`MarkIcon` и `GlowIcon` берут `var(--accent)` из токенов приложения (в AMBT —
из `@ambt-app/ui-kit/styles.css`).

## Публичный API

`HomeIcon`, `LogOutIcon`, `MarkIcon`, `GlowIcon`, `GithubIcon`, `GoogleIcon`.

| Проп | Тип | Что делает |
| --- | --- | --- |
| `title` | `string` | доступное имя: `<title>` внутри `<svg>` + `role="img"` |
| `titleId` | `string` | `id` для `<title>`, уезжает в `aria-labelledby` |
| остальные | `SVGProps<SVGSVGElement>` | пробрасываются на `<svg>` как есть |

Без `title` иконка декоративна — на `<svg>` стоит `aria-hidden="true"` и
скринридер её пропускает. `width` / `height` из исходного `.svg` работают как
значения по умолчанию, любой проп их перекрывает.

## Команды

| Команда | Что делает |
| --- | --- |
| `pnpm icons:gen` | перегенерировать `src/icons` из `src/assets` |
| `pnpm icons:check` | то же + `git diff --exit-code`: генерат не разошёлся с ассетами |
| `pnpm build` | сборка в `dist/` (ESM + `.d.ts`); `prebuild` дёргает `icons:gen` |
| `pnpm dev` | то же в watch-режиме |
| `pnpm storybook` | Storybook на `:6006` |
| `pnpm build-storybook` | статическая сборка Storybook в `storybook-static/` |
| `pnpm lint` / `pnpm lint:fix` | Biome |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` / `pnpm test:coverage` | Vitest |

## Структура

```text
src/
  assets/monochrome/    исходные .svg, цвет → currentColor (home, log-out)
  assets/brand/         исходные .svg с фирменными цветами (mark, glow, github, google)
  icons/                СГЕНЕРИРОВАНО: *.tsx + index.ts, руками не править
  index.ts              публичный API пакета
  Icons.stories.tsx     галерея для Storybook
scripts/
  svgr-base.cjs         общие опции SVGR для обоих наборов
  index-template.cjs    шаблон барреля с именованными экспортами
svgr.monochrome.cjs     набор «иконки интерфейса»
svgr.brand.cjs          набор «брендовые иконки»
```

Сборка bundleless: каждая иконка — свой файл в `dist/`. Вместе с
`"sideEffects": false` это даёт tree-shaking, потребитель двух иконок не тащит
все шесть.

## Как добавить иконку

1. Положить `.svg` в `src/assets/monochrome` (иконка интерфейса, красится
   `currentColor`) или в `src/assets/brand` (фирменные цвета сохраняются).
   Имя файла — kebab-case с суффиксом `-icon`: `home-icon.svg` → `HomeIcon`.
2. `pnpm icons:gen` — появятся `src/icons/HomeIcon.tsx` и строка в
   `src/icons/index.ts`. Оба файла коммитятся.
3. Правку ассета генерация подхватит на pre-commit; в CI расхождение ловит шаг
   `icons:check` (`pnpm icons:gen && git diff --exit-code src/icons`).

Генерат лежит в git, а не в `.gitignore`: работает автокомплит в IDE, в ревью
видно, что реально уезжает в пакет, а Storybook и `tsc` не зависят от порядка
запуска шагов.

### Что делает генерация

- `titleProp` вместо ручного `aria-label`: наружу торчат `title` / `titleId`,
  см. «Публичный API».
- Уникальность `id` внутри `clipPath` / `filter` / `gradient` обеспечивает
  svgo-плагин `prefixIds`: префикс статический, по имени файла. Два инстанса
  одной иконки делят `id`, но ссылаются на идентичные `defs`, так что визуально
  это не видно (раньше эту роль играл рантайм-`useId()`).
- `removeViewBox` в svgo выключен — без `viewBox` иконка перестала бы
  масштабироваться.
- `var(--accent)` в градиентах svgo не трогает: тема остаётся управляемой из CSS.

## Локальная разработка

Пакет живёт в `frontend/ambt_icons` рядом с platform-репо (см.
`scripts/clone-services.sh`). Экспорты идут из `dist/` — без сборки host
ничего не увидит.

### Storybook

```bash
# в этом репо
pnpm install
pnpm storybook          # http://localhost:6006
```

Из корня platform-репо (нужны Traefik и запись `icons.ambt.dev` в `/etc/hosts`):

```bash
docker compose --profile ui up icons-storybook
# → https://icons.ambt.dev
```

Storybook смотрит в исходники сам — пересборка `dist/` для него не нужна.

### Проверка внутри host'а

Манифесты потребителей (`package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`)
содержат только опубликованные версии `@ambt-app/*`; `link:` в них отсекается
pre-commit'ом. Чтобы увидеть незарелизенную иконку в самом host'е, есть
dev-alias уровня сборки — манифесты и lockfile он не трогает:

```bash
# терминал 1 — icons
pnpm dev                                  # rslib build --watch → dist/

# терминал 2 — host
AMBT_LOCAL_PKGS=icons pnpm dev            # или =1 / =all / =ui-kit,icons
```

Две оговорки, обе следуют из того, что alias работает только на этапе
бандлинга:

- **`dist/` нужно предварительно собрать** — alias указывает на него, а не на
  исходники. Без `pnpm build` (или watch выше) host покажет прошлую редакцию.
- **Пакет всё равно должен стоять из registry**: `tsc --noEmit`, IDE и vitest
  ходят в `node_modules` и про alias не знают.

Ручной `link:` остаётся редким исключением — для случаев, которые alias не
закрывает. В рабочей копии он допустим, в коммит его не пустит pre-commit.

Полностью решение и его альтернативы — в ADR-002 platform-репо
(`docs/adr/002-ui-kit.md`, решение 4).

## Релиз

Пакет: `@ambt-app/icons` → GitHub Packages (`ambt-app/ambt_frontend_icons`).
Публикует Actions `release.yml` по пушу тега `v*`: `pnpm build` +
`pnpm publish --no-git-checks` (`GITHUB_TOKEN`). Version в `package.json`
должна совпадать с тегом (`0.1.0` ↔ `v0.1.0`).

```bash
# 1. bump version (semver)
pnpm version 0.2.0 --no-git-tag-version   # или руками в package.json

# 2. закоммитить
git add package.json
git commit -m "chore: release 0.2.0"

# 3. тег = version с префиксом v
git tag v0.2.0

# 4. пуш коммита и тега — стартует release.yml
git push origin HEAD
git push origin v0.2.0
```
