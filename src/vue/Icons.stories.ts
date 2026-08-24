import type { Meta, StoryObj } from 'storybook-vue3-rsbuild';
import type { Component } from 'vue';
import { h } from 'vue';
import {
  ArchiveIcon,
  ArrowIcon,
  ArrowRightIcon,
  BoardIcon,
  ChatIcon,
  ChatServiceIcon,
  CheckIcon,
  CloseIcon,
  DocumentIcon,
  EditIcon,
  EyeIcon,
  FilterIcon,
  GithubIcon,
  GlowIcon,
  GoogleIcon,
  HomeIcon,
  InfoIcon,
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
  const entries = args.entries ?? [...MONOCHROME, ...BRAND];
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
