import { render, screen } from '@testing-library/react';
import type { ComponentType, ReactElement, SVGProps } from 'react';
import { describe, expect, it } from 'vitest';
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
} from '../index';

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { title?: string; titleId?: string }>;

const ICONS: [name: string, Icon: IconComponent][] = [
  ['HomeIcon', HomeIcon],
  ['UserIcon', UserIcon],
  ['LogOutIcon', LogOutIcon],
  ['MenuIcon', MenuIcon],
  ['CloseIcon', CloseIcon],
  ['DocumentIcon', DocumentIcon],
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
  ['ChatServiceIcon', ChatServiceIcon],
  ['TrackerServiceIcon', TrackerServiceIcon],
  ['MarkIcon', MarkIcon],
  ['GlowIcon', GlowIcon],
  ['GithubIcon', GithubIcon],
  ['GoogleIcon', GoogleIcon],
  ['ArchiveIcon', ArchiveIcon],
  ['BoardIcon', BoardIcon],
  ['FilterIcon', FilterIcon],
  ['MoreIcon', MoreIcon],
  ['RestoreIcon', RestoreIcon],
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
  ['CopyIcon', CopyIcon],
  ['KeyIcon', KeyIcon],
];

/** Без title у иконки нет доступной роли, поэтому достаём <svg> из контейнера. */
const renderIcon = (ui: ReactElement): SVGSVGElement => {
  const { container } = render(ui);
  const svg = container.querySelector('svg');
  if (!svg) {
    throw new Error('icon did not render an <svg> element');
  }
  return svg;
};

describe('public API', () => {
  it('exports exactly the forty-four documented icons', async () => {
    // Динамический импорт вместо `import * as`: нужен весь список экспортов,
    // чтобы случайно добавленный публичный символ было видно в диффе теста.
    const publicApi = await import('../index');

    expect(Object.keys(publicApi).sort()).toEqual([
      'ArchiveIcon',
      'ArrowIcon',
      'ArrowRightIcon',
      'BellIcon',
      'BlockedIcon',
      'BoardIcon',
      'ChatIcon',
      'ChatServiceIcon',
      'CheckIcon',
      'CloseIcon',
      'CommentIcon',
      'CopyIcon',
      'DocumentIcon',
      'EditIcon',
      'EyeIcon',
      'FilterIcon',
      'GithubIcon',
      'GlowIcon',
      'GoogleIcon',
      'HomeIcon',
      'InfoIcon',
      'KeyIcon',
      'LinkBlocksIcon',
      'LinkDuplicatesIcon',
      'LinkIcon',
      'LogOutIcon',
      'MarkIcon',
      'MenuIcon',
      'MoreIcon',
      'OrganizationIcon',
      'PlusIcon',
      'QrCodeIcon',
      'RestoreIcon',
      'SearchIcon',
      'SettingsIcon',
      'SystemSettingsIcon',
      'TrackerServiceIcon',
      'TypeBugIcon',
      'TypeEpicIcon',
      'TypeStoryIcon',
      'TypeSubtaskIcon',
      'TypeTaskIcon',
      'UserIcon',
      'WarningIcon',
    ]);
  });
});

describe.each(ICONS)('%s', (_name, Icon) => {
  it('renders an svg with a viewBox', () => {
    const svg = renderIcon(<Icon />);

    expect(svg).toHaveAttribute('viewBox');
    expect(svg.getAttribute('viewBox')).not.toBe('');
  });

  it('is decorative by default', () => {
    const svg = renderIcon(<Icon />);

    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('role');
    expect(svg.querySelector('title')).toBeNull();
  });

  it('becomes an accessible image when title is passed', () => {
    renderIcon(<Icon title="Ambit" />);

    const svg = screen.getByRole('img', { name: 'Ambit' });
    expect(svg).not.toHaveAttribute('aria-hidden');
  });

  it('wires titleId into aria-labelledby', () => {
    const svg = renderIcon(<Icon title="Ambit" titleId="icon-title" />);

    expect(svg).toHaveAttribute('aria-labelledby', 'icon-title');
    expect(svg.querySelector('title')).toHaveAttribute('id', 'icon-title');
  });

  it('forwards props to the svg element and lets them win over defaults', () => {
    const svg = renderIcon(<Icon className="icon" width={48} height={48} data-testid="icon" />);

    expect(svg).toHaveAttribute('width', '48');
    expect(svg).toHaveAttribute('height', '48');
    expect(svg).toHaveClass('icon');
    expect(svg).toHaveAttribute('data-testid', 'icon');
  });
});

describe('colors', () => {
  it('paints interface icons with currentColor', () => {
    for (const Icon of [
      HomeIcon,
      UserIcon,
      LogOutIcon,
      MenuIcon,
      CloseIcon,
      DocumentIcon,
      EyeIcon,
      EditIcon,
      CheckIcon,
      PlusIcon,
      WarningIcon,
      InfoIcon,
      OrganizationIcon,
      LinkIcon,
      SystemSettingsIcon,
      SearchIcon,
      SettingsIcon,
      ArrowIcon,
      TypeEpicIcon,
      TypeStoryIcon,
      TypeTaskIcon,
      TypeBugIcon,
      TypeSubtaskIcon,
      BellIcon,
      BlockedIcon,
      LinkBlocksIcon,
      LinkDuplicatesIcon,
      CommentIcon,
      CopyIcon,
      KeyIcon,
    ]) {
      const svg = renderIcon(<Icon />);

      expect(svg.querySelector('[stroke="currentColor"], [fill="currentColor"]')).not.toBeNull();
    }
  });

  it('keeps brand colors untouched', () => {
    const google = renderIcon(<GoogleIcon />);

    expect(google.querySelector('[fill="#4285F4"]')).not.toBeNull();
  });

  it('keeps the --accent custom property in brand gradients', () => {
    for (const Icon of [MarkIcon, GlowIcon]) {
      const svg = renderIcon(<Icon />);
      const stops = [...svg.querySelectorAll('stop')].map((stop) =>
        stop.getAttribute('stop-color'),
      );

      expect(stops).toContain('var(--accent)');
    }
  });
});

describe('ids', () => {
  it('prefixes ids per source file so two icons never collide', () => {
    const collectIds = (svg: SVGSVGElement) =>
      [...svg.querySelectorAll('[id]')].map((node) => node.id);

    const markIds = collectIds(renderIcon(<MarkIcon />));
    const githubIds = collectIds(renderIcon(<GithubIcon />));

    expect(markIds.length).toBeGreaterThan(0);
    expect(githubIds.length).toBeGreaterThan(0);
    expect(markIds.every((id) => id.includes('mark-icon'))).toBe(true);
    expect(githubIds.every((id) => id.includes('github-icon'))).toBe(true);
    expect(markIds.filter((id) => githubIds.includes(id))).toEqual([]);
  });

  it('gives each MarkIcon instance its own gradient ids', () => {
    const collectIds = (svg: SVGSVGElement) =>
      [...svg.querySelectorAll('[id]')].map((node) => node.id);

    const first = collectIds(renderIcon(<MarkIcon />));
    const second = collectIds(renderIcon(<MarkIcon />));

    expect(first.length).toBeGreaterThan(0);
    expect(first.filter((id) => second.includes(id))).toEqual([]);
  });
});
