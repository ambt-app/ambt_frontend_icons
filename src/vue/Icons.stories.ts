import type { Meta, StoryObj } from 'storybook-vue3-rsbuild';
import type { Component } from 'vue';
import { h } from 'vue';
import {
  ArchiveIcon,
  ArrowIcon,
  ArrowRightIcon,
  BellIcon,
  BlockedIcon,
  BoardIcon,
  ChatIcon,
  ChatServiceIcon,
  CheckIcon,
  CloseIcon,
  CommentIcon,
  CopyIcon,
  DocumentIcon,
  EditIcon,
  EyeIcon,
  FilterIcon,
  GithubIcon,
  GlowIcon,
  GoogleIcon,
  HomeIcon,
  InfoIcon,
  KeyIcon,
  LinkBlocksIcon,
  LinkDuplicatesIcon,
  LinkIcon,
  LogOutIcon,
  MarkIcon,
  MenuIcon,
  MoreIcon,
  OrganizationIcon,
  PlusIcon,
  QrCodeIcon,
  RestoreIcon,
  SearchIcon,
  SettingsIcon,
  SystemSettingsIcon,
  TrackerServiceIcon,
  TypeBugIcon,
  TypeEpicIcon,
  TypeStoryIcon,
  TypeSubtaskIcon,
  TypeTaskIcon,
  UserIcon,
  WarningIcon,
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
  ['LinkBlocksIcon', LinkBlocksIcon],
  ['LinkDuplicatesIcon', LinkDuplicatesIcon],
  ['CommentIcon', CommentIcon],
];

/**
 * Токены доступа (K-37): «Копировать» и «Выпустить токен», пустая карточка
 * токенов в профиле. В кнопках 14–16 px, в пустом состоянии 20; цвет — currentColor.
 */
const TOKENS: readonly IconEntry[] = [
  ['CopyIcon', CopyIcon],
  ['KeyIcon', KeyIcon],
];

/** Размеры, на которых кадры K-18 и K-37 показывают иконки этапа Б и токенов. */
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
  const entries = args.entries ?? [...MONOCHROME, ...STAGE_B, ...TOKENS, ...BRAND];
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
