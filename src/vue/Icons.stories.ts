import type { Meta, StoryObj } from 'storybook-vue3-rsbuild';
import type { Component } from 'vue';
import { h } from 'vue';
import {
  ArchiveIcon,
  ArrowDownIcon,
  ArrowIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  AttachIcon,
  BellIcon,
  BellOffIcon,
  BlockedIcon,
  BoardIcon,
  BoldIcon,
  BulletListIcon,
  ChatIcon,
  ChatServiceIcon,
  CheckIcon,
  ChecklistIcon,
  CloseIcon,
  CodeBlockIcon,
  CodeIcon,
  CommentIcon,
  CopyIcon,
  DeletedIcon,
  DividerIcon,
  DocumentIcon,
  EditIcon,
  EyeIcon,
  FileArchiveIcon,
  FileDocIcon,
  FileImageIcon,
  FileOtherIcon,
  FilePdfIcon,
  FileSheetIcon,
  FilterIcon,
  FlagIcon,
  GithubIcon,
  GlowIcon,
  GoogleIcon,
  HistoryIcon,
  HomeIcon,
  ImageIcon,
  InfoIcon,
  ItalicIcon,
  KeyboardIcon,
  KeyIcon,
  LinkBlocksIcon,
  LinkDuplicatesIcon,
  LinkIcon,
  LinkInIcon,
  LockIcon,
  LogOutIcon,
  MarkIcon,
  MenuIcon,
  MoreIcon,
  OpenFullIcon,
  OrderedListIcon,
  OrganizationIcon,
  PageIcon,
  PencilIcon,
  PinIcon,
  PlusIcon,
  PriorityHighestIcon,
  PriorityHighIcon,
  PriorityLowestIcon,
  PriorityLowIcon,
  PriorityMediumIcon,
  QrCodeIcon,
  QuoteIcon,
  ReactionAddIcon,
  RestoreIcon,
  SearchIcon,
  SettingsIcon,
  SidebarIcon,
  SpaceIcon,
  StarFilledIcon,
  StarIcon,
  StrikeIcon,
  SystemSettingsIcon,
  TableIcon,
  TemplateIcon,
  TrackerServiceIcon,
  TrashIcon,
  TypeBugIcon,
  TypeEpicIcon,
  TypeStoryIcon,
  TypeSubtaskIcon,
  TypeTaskIcon,
  UserIcon,
  WarningIcon,
  WikiIcon,
} from './icons';

type IconEntry = readonly [name: string, Icon: Component];

/** Иконки интерфейса: цвет берут из currentColor, поэтому реагируют на контрол `color`. */
const MONOCHROME: readonly IconEntry[] = [
  ['HomeIcon', HomeIcon],
  ['UserIcon', UserIcon],
  ['LogOutIcon', LogOutIcon],
  ['MenuIcon', MenuIcon],
  ['CloseIcon', CloseIcon],
  ['EyeIcon', EyeIcon],
  ['EditIcon', EditIcon],
  ['CheckIcon', CheckIcon],
  ['PlusIcon', PlusIcon],
  ['QrCodeIcon', QrCodeIcon],
  ['WarningIcon', WarningIcon],
  ['InfoIcon', InfoIcon],
  ['OrganizationIcon', OrganizationIcon],
  ['LinkIcon', LinkIcon],
  ['SystemSettingsIcon', SystemSettingsIcon],
  ['SearchIcon', SearchIcon],
  ['SettingsIcon', SettingsIcon],
  ['ArrowIcon', ArrowIcon],
  ['ArrowRightIcon', ArrowRightIcon],
  ['ChatIcon', ChatIcon],
  ['DocumentIcon', DocumentIcon],
  ['ChatServiceIcon', ChatServiceIcon],
  ['TrackerServiceIcon', TrackerServiceIcon],
  ['ArchiveIcon', ArchiveIcon],
  ['BoardIcon', BoardIcon],
  ['FilterIcon', FilterIcon],
  ['MoreIcon', MoreIcon],
  ['RestoreIcon', RestoreIcon],
];

/**
 * Этап Б (K-18, NF-01): типы задач, связи, комментарии и уведомления.
 * Цвет в иконку не зашит — тип красит потребитель через currentColor.
 */
const STAGE_B: readonly IconEntry[] = [
  ['TypeEpicIcon', TypeEpicIcon],
  ['TypeStoryIcon', TypeStoryIcon],
  ['TypeTaskIcon', TypeTaskIcon],
  ['TypeBugIcon', TypeBugIcon],
  ['TypeSubtaskIcon', TypeSubtaskIcon],
  ['BellIcon', BellIcon],
  ['BlockedIcon', BlockedIcon],
  ['FlagIcon', FlagIcon],
  ['LinkBlocksIcon', LinkBlocksIcon],
  ['LinkDuplicatesIcon', LinkDuplicatesIcon],
  ['CommentIcon', CommentIcon],
  ['ReactionAddIcon', ReactionAddIcon],
  ['SidebarIcon', SidebarIcon],
  ['PinIcon', PinIcon],
  ['BellOffIcon', BellOffIcon],
];

/**
 * Токены доступа (K-37): «Копировать» и «Выпустить токен», пустая карточка
 * токенов в профиле. В кнопках 14–16 px, в пустом состоянии 20; цвет — currentColor.
 */
const TOKENS: readonly IconEntry[] = [
  ['CopyIcon', CopyIcon],
  ['KeyIcon', KeyIcon],
];

/**
 * Вики (K-28): продукт, пространство, страница, избранное, история, корзина,
 * вложение, шаблон, блокировка, шесть типов файлов и кнопки панели редактора —
 * в порядке кадра. В интерфейсе 14–20 px; звезду «в избранном» потребитель
 * красит в --accent через color.
 */
const WIKI: readonly IconEntry[] = [
  ['WikiIcon', WikiIcon],
  ['SpaceIcon', SpaceIcon],
  ['PageIcon', PageIcon],
  ['StarIcon', StarIcon],
  ['StarFilledIcon', StarFilledIcon],
  ['HistoryIcon', HistoryIcon],
  ['TrashIcon', TrashIcon],
  ['AttachIcon', AttachIcon],
  ['TemplateIcon', TemplateIcon],
  ['LockIcon', LockIcon],
  ['FilePdfIcon', FilePdfIcon],
  ['FileImageIcon', FileImageIcon],
  ['FileDocIcon', FileDocIcon],
  ['FileSheetIcon', FileSheetIcon],
  ['FileArchiveIcon', FileArchiveIcon],
  ['FileOtherIcon', FileOtherIcon],
  ['BoldIcon', BoldIcon],
  ['ItalicIcon', ItalicIcon],
  ['StrikeIcon', StrikeIcon],
  ['CodeIcon', CodeIcon],
  ['BulletListIcon', BulletListIcon],
  ['OrderedListIcon', OrderedListIcon],
  ['ChecklistIcon', ChecklistIcon],
  ['QuoteIcon', QuoteIcon],
  ['CodeBlockIcon', CodeBlockIcon],
  ['TableIcon', TableIcon],
  ['ImageIcon', ImageIcon],
  ['DividerIcon', DividerIcon],
  ['KeyboardIcon', KeyboardIcon],
];

/**
 * Шторки сущностей и упоминания (K-47, AMBT-171): «удалено» в чипах и панели
 * состояния, «открыть на полном экране», «входящие ссылки» — заголовок
 * «Ссылаются на страницу», карандаш «Изменить». Замок — `LockIcon` вики,
 * «открыть на доске» — `BoardIcon`. В чипах и кнопках 13–16 px, в панели
 * состояния — 24.
 */
const ENTITY: readonly IconEntry[] = [
  ['DeletedIcon', DeletedIcon],
  ['OpenFullIcon', OpenFullIcon],
  ['LinkInIcon', LinkInIcon],
  ['PencilIcon', PencilIcon],
];

/**
 * Порядок сортировки (K-51, AMBT-238): стрелки ↑ «по возрастанию» и ↓ «по
 * убыванию» в сортируемом заголовке таблицы кита. В заголовке — 12 px.
 */
const SORT: readonly IconEntry[] = [
  ['ArrowUpIcon', ArrowUpIcon],
  ['ArrowDownIcon', ArrowDownIcon],
];

/**
 * Уровни приоритета (K-54, ADR-077, AMBT-254): от «Наивысшего» до «Наименьшего».
 * Обводка 2 — по кадру, толще остального набора: значок стоит на 12 и 16 px.
 * Цвет уровня (--err / --warn / --sub) задаёт кит через `color`.
 */
const PRIORITY: readonly IconEntry[] = [
  ['PriorityHighestIcon', PriorityHighestIcon],
  ['PriorityHighIcon', PriorityHighIcon],
  ['PriorityMediumIcon', PriorityMediumIcon],
  ['PriorityLowIcon', PriorityLowIcon],
  ['PriorityLowestIcon', PriorityLowestIcon],
];

/** Размеры, на которых кадры K-18, K-37 и K-28 показывают иконки этапа Б, токенов и вики. */
const SMALL_SIZES = [14, 16, 20, 24] as const;

/** Брендовые: фирменные цвета и градиенты, `color` на них не влияет. */
const BRAND: readonly IconEntry[] = [
  ['MarkIcon', MarkIcon],
  ['GlowIcon', GlowIcon],
  ['GithubIcon', GithubIcon],
  ['GoogleIcon', GoogleIcon],
];

interface GalleryArgs {
  size: number;
  color: string;
  entries?: readonly IconEntry[];
}

const Gallery = (args: GalleryArgs) => {
  const entries = args.entries ?? [
    ...MONOCHROME,
    ...STAGE_B,
    ...TOKENS,
    ...WIKI,
    ...ENTITY,
    ...SORT,
    ...PRIORITY,
    ...BRAND,
  ];
  return h(
    'div',
    {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: '16px',
        minWidth: '560px',
        color: args.color,
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      },
    },
    entries.map(([name, Icon]) =>
      h(
        'figure',
        {
          key: name,
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            margin: 0,
            padding: '16px',
            borderRadius: '12px',
            background: '#141422',
          },
        },
        [
          h(
            'span',
            {
              style: {
                display: 'grid',
                placeItems: 'center',
                width: `${args.size}px`,
                height: `${args.size}px`,
              },
            },
            [h(Icon, { width: args.size, height: args.size })],
          ),
          h('figcaption', { style: { fontSize: '12px', opacity: 0.7 } }, name),
        ],
      ),
    ),
  );
};

const meta = {
  title: 'Icons/Gallery',
  parameters: {
    layout: 'centered',
  },
  args: {
    size: 32,
    color: '#e6e6f0',
  },
  argTypes: {
    size: { control: { type: 'range', min: 12, max: 128, step: 4 } },
    color: { control: 'color' },
    entries: { control: false },
  },
  render: (args) => ({
    setup: () => () => Gallery(args as GalleryArgs),
  }),
} satisfies Meta<GalleryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const All: Story = {};

export const Monochrome: Story = {
  args: { entries: MONOCHROME },
};

export const Brand: Story = {
  args: { entries: BRAND },
};

/** Строка на иконку, столбец на размер: штрих 1.5 на сетке 24 сверяется на малых размерах. */
const sizeTable = (entries: readonly IconEntry[], color: string) =>
  h(
    'table',
    {
      style: {
        borderSpacing: '16px 12px',
        color,
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        fontSize: '12px',
      },
    },
    [
      h('thead', [
        h('tr', [
          h('th'),
          ...SMALL_SIZES.map((px) =>
            h('th', { key: px, style: { fontWeight: 400, opacity: 0.7 } }, `${px}px`),
          ),
        ]),
      ]),
      h(
        'tbody',
        entries.map(([name, Icon]) =>
          h('tr', { key: name }, [
            h('td', { style: { opacity: 0.7, textAlign: 'right' } }, name),
            ...SMALL_SIZES.map((px) =>
              h('td', { key: px, style: { textAlign: 'center' } }, [
                h(Icon, { width: px, height: px }),
              ]),
            ),
          ]),
        ),
      ),
    ],
  );

/**
 * Иконки этапа Б на 14/16/20/24 px — для сверки с кадром K-18: штрих 1.5 на
 * сетке 24 должен читаться и на 14 px (строки списков и бейджи типа).
 */
export const StageB: Story = {
  argTypes: {
    size: { table: { disable: true } },
    entries: { table: { disable: true } },
  },
  render: (args) => ({
    setup: () => () => sizeTable(STAGE_B, args.color),
  }),
};

/** Иконки токенов на 14/16/20/24 px — для сверки с кадром K-37. */
export const Tokens: Story = {
  argTypes: {
    size: { table: { disable: true } },
    entries: { table: { disable: true } },
  },
  render: (args) => ({
    setup: () => () => sizeTable(TOKENS, args.color),
  }),
};

/** Иконки вики на 14/16/20/24 px — для сверки с кадром K-28. */
export const Wiki: Story = {
  argTypes: {
    size: { table: { disable: true } },
    entries: { table: { disable: true } },
  },
  render: (args) => ({
    setup: () => () => sizeTable(WIKI, args.color),
  }),
};

/** Иконки шторок сущностей на 14/16/20/24 px — для сверки с кадром K-47. */
export const Entity: Story = {
  argTypes: {
    size: { table: { disable: true } },
    entries: { table: { disable: true } },
  },
  render: (args) => ({
    setup: () => () => sizeTable(ENTITY, args.color),
  }),
};

/** Стрелки порядка сортировки на 14/16/20/24 px — для сверки с кадром K-51 (в заголовке — 12). */
export const Sort: Story = {
  argTypes: {
    size: { table: { disable: true } },
    entries: { table: { disable: true } },
  },
  render: (args) => ({
    setup: () => () => sizeTable(SORT, args.color),
  }),
};

/** Уровни приоритета на 14/16/20/24 px — для сверки с кадром K-54 (на карточке — 16, в подписи — 12). */
export const Priority: Story = {
  argTypes: {
    size: { table: { disable: true } },
    entries: { table: { disable: true } },
  },
  render: (args) => ({
    setup: () => () => sizeTable(PRIORITY, args.color),
  }),
};

/**
 * `title` превращает декоративную иконку в озвучиваемую: появляется <title>,
 * role="img", а aria-hidden снимается.
 */
export const WithTitle: Story = {
  args: { size: 64 },
  argTypes: {
    entries: { table: { disable: true } },
  },
  render: (args) => ({
    setup: () => () =>
      h(
        'div',
        {
          style: {
            display: 'flex',
            gap: '24px',
            alignItems: 'center',
            color: args.color,
          },
        },
        [
          h(MarkIcon, {
            width: args.size,
            height: args.size,
            title: 'Ambit',
            titleId: 'mark-icon-title',
          }),
          h(HomeIcon, { width: args.size, height: args.size, title: 'Home' }),
        ],
      ),
  }),
};

/**
 * GlowIcon — декоративная подложка: в сетке почти не видна, отдельная стори в полный размер.
 */
export const Glow: Story = {
  render: () => ({
    setup: () => () => h(GlowIcon, { width: 400, height: 400 }),
  }),
};
