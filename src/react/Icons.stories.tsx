import type { ComponentType, SVGProps } from 'react';
import type { Meta, StoryObj } from 'storybook-react-rsbuild';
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

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { title?: string; titleId?: string }>;
type IconEntry = readonly [name: string, Icon: IconComponent];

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

interface GalleryProps {
  /** Размер иконки в пикселях: уезжает в width/height и перекрывает значение из .svg. */
  size: number;
  /** currentColor для набора monochrome. */
  color: string;
  entries?: readonly IconEntry[];
}

const Gallery = ({
  size,
  color,
  entries = [...MONOCHROME, ...STAGE_B, ...TOKENS, ...BRAND],
}: GalleryProps) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
      gap: 16,
      minWidth: 560,
      color,
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
    }}
  >
    {entries.map(([name, Icon]) => (
      <figure
        key={name}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          margin: 0,
          padding: 16,
          borderRadius: 12,
          background: '#141422',
        }}
      >
        <span style={{ display: 'grid', placeItems: 'center', width: size, height: size }}>
          <Icon width={size} height={size} />
        </span>
        <figcaption style={{ fontSize: 12, opacity: 0.7 }}>{name}</figcaption>
      </figure>
    ))}
  </div>
);

// Тип аннотирован явно: с `satisfies` tsc не может назвать выводимый тип (TS2742).
const meta: Meta<typeof Gallery> = {
  title: 'Icons/Gallery',
  component: Gallery,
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
};

export default meta;

type Story = StoryObj<typeof Gallery>;

export const All: Story = {};

export const Monochrome: Story = {
  args: { entries: MONOCHROME },
};

export const Brand: Story = {
  args: { entries: BRAND },
};

interface SizeTableProps {
  entries: readonly IconEntry[];
  color: string;
}

/** Строка на иконку, столбец на размер: штрих 1.5 на сетке 24 сверяется на малых размерах. */
const SizeTable = ({ entries, color }: SizeTableProps) => (
  <table
    style={{
      borderSpacing: '16px 12px',
      color,
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      fontSize: 12,
    }}
  >
    <thead>
      <tr>
        <th />
        {SMALL_SIZES.map((px) => (
          <th key={px} style={{ fontWeight: 400, opacity: 0.7 }}>
            {px}px
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {entries.map(([name, Icon]) => (
        <tr key={name}>
          <td style={{ opacity: 0.7, textAlign: 'right' }}>{name}</td>
          {SMALL_SIZES.map((px) => (
            <td key={px} style={{ textAlign: 'center' }}>
              <Icon width={px} height={px} />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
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
  render: ({ color }) => <SizeTable entries={STAGE_B} color={color} />,
};

/** Иконки токенов на 14/16/20/24 px — для сверки с кадром K-37. */
export const Tokens: Story = {
  argTypes: {
    size: { table: { disable: true } },
    entries: { table: { disable: true } },
  },
  render: ({ color }) => <SizeTable entries={TOKENS} color={color} />,
};

/**
 * `title` превращает декоративную иконку в озвучиваемую: появляется <title>,
 * role="img", а aria-hidden снимается. Проверяется скринридером или инспектором.
 */
export const WithTitle: Story = {
  args: { size: 64 },
  argTypes: {
    entries: { table: { disable: true } },
  },
  render: ({ size, color }) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', color }}>
      <MarkIcon width={size} height={size} title="Ambit" titleId="mark-icon-title" />
      <HomeIcon width={size} height={size} title="Home" />
    </div>
  ),
};

/**
 * GlowIcon — декоративная подложка страницы: размытый радиальный градиент на
 * var(--accent). В сетке её почти не видно, поэтому отдельная стори в полный размер.
 */
export const Glow: Story = {
  render: () => <GlowIcon width={400} height={400} />,
};
