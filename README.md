# @ambt-app/icons

Иконки приложений AMBT: React- и Vue-компоненты, сгенерированные из `.svg`.
Собирается [Rslib](https://rslib.rs) в bundleless-режиме, витрины — Storybook на Rsbuild
(React и Vue отдельно).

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

Импорты только через subpath — корневого экспорта нет:

```tsx
import { HomeIcon, MarkIcon } from '@ambt-app/icons/react';

<HomeIcon width={20} height={20} />  // цвет наследуется от текста
<MarkIcon title="Ambit" />           // доступное имя для скринридера
```

```vue
<script setup lang="ts">
import { HomeIcon, MarkIcon } from '@ambt-app/icons/vue';
</script>

<template>
  <HomeIcon :width="20" :height="20" />
  <MarkIcon title="Ambit" />
</template>
```

Peers: `react` и `vue` — оба optional (`peerDependenciesMeta`). Своего CSS пакет не
везёт: брендовые `MarkIcon` и `GlowIcon` берут `var(--accent)` из токенов приложения
(в AMBT — из `@ambt-app/ui-kit/styles.css`).

## Публичный API

Одинаковые имена в обоих входах: `HomeIcon`, `UserIcon`, `LogOutIcon`, `MenuIcon`,
`CloseIcon`, `EyeIcon`, `EditIcon`, `CheckIcon`, `PlusIcon`, `WarningIcon`, `InfoIcon`,
`OrganizationIcon`, `LinkIcon`, `SettingsIcon`, `SystemSettingsIcon`, `SearchIcon`, `ArrowIcon`,
`ArrowRightIcon`, `DocumentIcon`, `BoardIcon`, `MoreIcon`, `FilterIcon`, `ArchiveIcon`,
`RestoreIcon`, `ChatIcon`, `QrCodeIcon`, `ChatServiceIcon`, `TrackerServiceIcon`, `MarkIcon`,
`GlowIcon`, `GithubIcon`, `GoogleIcon`.

Этап Б (кадры K-18 и NF-01 проекта Claude Design): типы задач `TypeEpicIcon`,
`TypeStoryIcon`, `TypeTaskIcon`, `TypeBugIcon`, `TypeSubtaskIcon`; связи и
блокировка `LinkBlocksIcon`, `LinkDuplicatesIcon`, `BlockedIcon`; `CommentIcon` и
`BellIcon`. Цвет типа в иконку не зашит: его задаёт потребитель через `color`
(иконка красится `currentColor`).

Токены доступа (кадр K-37 и `kit/ic-tok` проекта Claude Design): `CopyIcon` для
«Копировать» и `KeyIcon` для «Выпустить токен» и пустой карточки токенов. В кнопках —
14–16 px, в пустом состоянии — 20 px, цвет — `currentColor`.

Вики (кадр K-28 и `kit/ic-wiki` проекта Claude Design), в интерфейсе 14–20 px:

- продукт и навигация — `WikiIcon`, `SpaceIcon`, `PageIcon`, `StarIcon`,
  `StarFilledIcon`, `HistoryIcon`, `TrashIcon`, `AttachIcon`, `TemplateIcon`, `LockIcon`;
- типы файлов — `FilePdfIcon`, `FileImageIcon`, `FileDocIcon`, `FileSheetIcon`,
  `FileArchiveIcon`, `FileOtherIcon`;
- панель редактора — `BoldIcon`, `ItalicIcon`, `StrikeIcon`, `CodeIcon`,
  `BulletListIcon`, `OrderedListIcon`, `ChecklistIcon`, `QuoteIcon`, `CodeBlockIcon`,
  `TableIcon`, `ImageIcon`, `DividerIcon`, `KeyboardIcon`.

Шторки сущностей и упоминания (кадр K-47 и `kit/ic-ent` проекта Claude Design, AMBT-171), в чипах и
кнопках 13–16 px, в панели состояния шторки — 24 px: `DeletedIcon` — «удалено», `OpenFullIcon` —
«открыть на полном экране», `LinkInIcon` — входящие ссылки («Ссылаются на страницу»),
`PencilIcon` — «Изменить». Замок «нет доступа» — `LockIcon` вики, «открыть на доске» —
`BoardIcon`: рисунок кадра совпадает с ним, вторая доска в наборе не нужна.

Помеха (ADR-079, кадры NF-18): `FlagIcon` — ручная отметка «работа застряла» на карточке, в списке, в
шторке и в меню; на карточке 15 px. Обводка 1.75 — по кадру. Цвет (`--warn`) задаёт потребитель через
`color`. Не `BlockedIcon`: тот — «ждёт другую задачу» из связи.

Реакции на комментарии (ADR-083, кадры NF-22): `ReactionAddIcon` — «Добавить реакцию», смайл с плюсом
в конце ряда реакций, в шапке комментария и в строке действий на узкой ширине; 16 px, цвет —
`currentColor` (у кнопки — `--sub`).

Сворачиваемое меню и список (AMBT-554, кадры SH-12 и CH-9, кандидат K-61): `SidebarIcon` — «Боковая
панель», кнопки «Свернуть меню» / «Развернуть меню» внизу меню хоста и «Скрыть список» / «Показать
список» в чате; 18 px в рейле, 16 в кнопке 32, цвет — `currentColor`. Обводка 1,5.

Закреплённые сообщения чата (AMBT-557, кадры CH-6.8 и CH-6.9, кандидат K-59): `PinIcon` — «Закреплённые»,
кнопка «Все закреплённые» на плашке закреплённого и заголовок экрана «Все закреплённые»; 15 px в кнопке 32,
18 в кнопке 44 на 375, 16 в заголовке экрана, цвет — `currentColor`. Обводка 1,5.

Приглушённая беседа (AMBT-557, кадры CH-10.2 и CH-11, кандидат K-62): `BellOffIcon` — «Колокольчик
перечёркнут», приглушённая беседа и пространство в списке чата (14 перед числом), плашка «Отключено
до …» в меню «Уведомления» (16); 18 px в рейле и строке 40, 16 в кнопке 32, цвет — `currentColor`.
Обводка 1,5.

Порядок сортировки (кадр K-51, AMBT-238): `ArrowUpIcon` — «по возрастанию», `ArrowDownIcon` —
«по убыванию» в сортируемом заголовке таблицы кита, 12 px, цвет — `currentColor`. `ArrowIcon` —
шеврон раскрытия, для порядка не годится.

Уровни приоритета (кадр K-54, ADR-077, AMBT-254): `PriorityHighestIcon` — «Наивысший» (две
стрелки вверх), `PriorityHighIcon` — «Высокий» (одна вверх), `PriorityMediumIcon` — «Средний»
(две черты), `PriorityLowIcon` — «Низкий» (одна вниз), `PriorityLowestIcon` — «Наименьший» (две
вниз). На карточке — 16 px, рядом с подписью — 12 px; обводка 2 по кадру, толще остального набора.
Цвет уровня (`--err` / `--warn` / `--sub`) в иконку не зашит — его ставит компонент кита через
`color`. «Без приоритета» значка не имеет; значка серьёзности нет — серьёзность только подписью.

Имена кнопок редактора — по узлам TipTap (`bulletList`, `orderedList`, `codeBlock`), в макете
файлы `ul`, `ol`, `codeblock`, `star-fill`. Звезду «в избранном» (`StarFilledIcon`) потребитель
красит в `--accent` через `color`.

| Проп | Тип | Что делает |
| --- | --- | --- |
| `title` | `string` | доступное имя: `<title>` внутри `<svg>` + `role="img"` |
| `titleId` | `string` | `id` для `<title>`, уезжает в `aria-labelledby` |
| остальные | attrs на `<svg>` | пробрасываются как есть (`SVGProps` / `$attrs`) |

Без `title` иконка декоративна — на `<svg>` стоит `aria-hidden="true"` и
скринридер её пропускает. `width` / `height` из исходного `.svg` работают как
значения по умолчанию, любой проп/attr их перекрывает.

## Команды

| Команда | Что делает |
| --- | --- |
| `pnpm icons:gen` | перегенерировать `src/react/icons` и `src/vue/icons` из `src/assets` |
| `pnpm icons:check` | то же + `git diff --exit-code`: генерат не разошёлся с ассетами |
| `pnpm build` | сборка в `dist/` (ESM + `.d.ts`); `prebuild` дёргает `icons:gen` |
| `pnpm dev` | rslib в watch-режиме |
| `pnpm storybook` | Storybook React на `:6006` |
| `pnpm storybook:vue` | Storybook Vue на `:6007` |
| `pnpm build-storybook` / `build-storybook:vue` | статические сборки |
| `pnpm lint` / `pnpm lint:fix` | Biome |
| `pnpm typecheck` | `tsc` + `vue-tsc` |
| `pnpm test` / `pnpm test:coverage` | Vitest |

## Структура

```text
src/
  assets/monochrome/    исходные .svg, цвет → currentColor (home, user, …, document, type-*, link-*, bell, comment, copy, key, вики)
  assets/brand/         исходные .svg с фирменными цветами (mark, glow, github, google)
  react/icons/          СГЕНЕРИРОВАНО: *.tsx + index.ts, руками не править
  react/index.ts        публичный API `@ambt-app/icons/react`
  vue/icons/            СГЕНЕРИРОВАНО: *.vue + index.ts, руками не править
  vue/index.ts          публичный API `@ambt-app/icons/vue`
scripts/
  icons-gen.cjs         оркестратор: optimize → emit react/vue → barrels
  optimize-svg.cjs      общий SVGO (+ monochrome → currentColor)
  emit-react.cjs        SVGR (@svgr/core) → TSX
  emit-vue.cjs          шаблон Vue SFC
  write-barrel.cjs      именованные экспорты
  svg-utils.cjs         имя компонента, разбор <svg>
```

Сборка bundleless: каждая иконка — свой файл в `dist/{react,vue}/`. Вместе с
`"sideEffects": false` это даёт tree-shaking.

## Как добавить иконку

1. Положить `.svg` в `src/assets/monochrome` (иконка интерфейса, красится
   `currentColor`) или в `src/assets/brand` (фирменные цвета сохраняются).
   Имя файла — kebab-case с суффиксом `-icon`: `home-icon.svg` → `HomeIcon`.
2. `pnpm icons:gen` — появятся React TSX, Vue SFC и строки в баррелях. Генерат
   коммитится.
3. Правку ассета генерация подхватит на pre-commit; в CI расхождение ловит шаг
   `icons:check`.

### Что делает генерация

- Общий SVGO (`removeViewBox: false`, `prefixIds`), затем два эмиттера.
- `title` / `titleId` в обоих фреймворках; без `title` — декоративная иконка.
- `var(--accent)` в градиентах svgo не трогает.

## Локальная разработка

Пакет живёт в `frontend/ambt_icons` рядом с platform-репо. Экспорты идут из `dist/` —
без сборки host ничего не увидит.

### Storybook

```bash
# в этом репо
pnpm install
pnpm storybook          # http://localhost:6006  (React)
pnpm storybook:vue      # http://localhost:6007  (Vue)
```

Из корня platform-репо (нужны Traefik и записи в `/etc/hosts`):

```bash
docker compose --profile ui up icons-storybook
# → https://icons.ambt.dev (React)
# → https://icons-vue.ambt.dev (Vue)
```

Storybook смотрит в исходники сам — пересборка `dist/` для него не нужна.

### Проверка внутри host'а

Манифесты потребителей содержат только опубликованные версии `@ambt-app/*`; `link:` в них
отсекается pre-commit'ом. Dev-alias уровня сборки:

```bash
# терминал 1 — icons
pnpm dev                                  # rslib build --watch → dist/

# терминал 2 — host
AMBT_LOCAL_PKGS=icons pnpm dev            # или =1 / =all / =ui-kit,icons
```

Alias указывает на `dist/react` (host — React). Пакет всё равно должен стоять из
registry: `tsc` / IDE / vitest ходят в `node_modules`.

## Релиз

Пакет: `@ambt-app/icons` → GitHub Packages (`ambt-app/ambt_frontend_icons`).
Публикует Actions `release.yml` по пушу тега `v*`: `pnpm build` +
`pnpm publish --no-git-checks` (`GITHUB_TOKEN`). Version в `package.json`
должна совпадать с тегом (`0.2.0` ↔ `v0.2.0`).

```bash
pnpm version 0.2.0 --no-git-tag-version   # или руками в package.json
git add package.json pnpm-lock.yaml
git commit -m "chore: release 0.2.0"
git tag v0.2.0
git push origin HEAD
git push origin v0.2.0
```
