import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import type { Component } from 'vue';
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

const ICONS: [name: string, Icon: Component][] = [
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
const mountIcon = (Icon: Component, props: Record<string, unknown> = {}): SVGSVGElement => {
  const wrapper = mount(Icon, { props });
  const svg = wrapper.find('svg');
  if (!svg.exists()) {
    throw new Error('icon did not render an <svg> element');
  }
  return svg.element as SVGSVGElement;
};

describe('public API', () => {
  it('exports exactly the forty-four documented icons', async () => {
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
    const svg = mountIcon(Icon);

    expect(svg.getAttribute('viewBox')).toBeTruthy();
  });

  it('is decorative by default', () => {
    const svg = mountIcon(Icon);

    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('role')).toBeNull();
    expect(svg.querySelector('title')).toBeNull();
  });

  it('becomes an accessible image when title is passed', () => {
    const svg = mountIcon(Icon, { title: 'Ambit' });

    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-hidden')).toBeNull();
    expect(svg.querySelector('title')?.textContent).toBe('Ambit');
  });

  it('wires titleId into aria-labelledby', () => {
    const svg = mountIcon(Icon, { title: 'Ambit', titleId: 'icon-title' });

    expect(svg.getAttribute('aria-labelledby')).toBe('icon-title');
    expect(svg.querySelector('title')?.getAttribute('id')).toBe('icon-title');
  });

  it('forwards attrs to the svg element and lets them win over defaults', () => {
    const svg = mountIcon(Icon, { class: 'icon', width: 48, height: 48, 'data-testid': 'icon' });

    expect(svg.getAttribute('width')).toBe('48');
    expect(svg.getAttribute('height')).toBe('48');
    expect(svg.getAttribute('class')).toContain('icon');
    expect(svg.getAttribute('data-testid')).toBe('icon');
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
      const svg = mountIcon(Icon);

      expect(svg.querySelector('[stroke="currentColor"], [fill="currentColor"]')).not.toBeNull();
    }
  });

  it('keeps brand colors untouched', () => {
    const google = mountIcon(GoogleIcon);

    expect(google.querySelector('[fill="#4285F4"]')).not.toBeNull();
  });

  it('keeps the --accent custom property in brand gradients', () => {
    for (const Icon of [MarkIcon, GlowIcon]) {
      const svg = mountIcon(Icon);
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

    const markIds = collectIds(mountIcon(MarkIcon));
    const githubIds = collectIds(mountIcon(GithubIcon));

    expect(markIds.length).toBeGreaterThan(0);
    expect(githubIds.length).toBeGreaterThan(0);
    expect(markIds.every((id) => id.includes('mark-icon'))).toBe(true);
    expect(githubIds.every((id) => id.includes('github-icon'))).toBe(true);
    expect(markIds.filter((id) => githubIds.includes(id))).toEqual([]);
  });

  it('gives each MarkIcon instance its own gradient ids', () => {
    const wrapper = mount({
      components: { MarkIcon },
      template: '<div><MarkIcon /><MarkIcon /></div>',
    });
    const [firstSvg, secondSvg] = wrapper.findAll('svg');
    if (!firstSvg || !secondSvg) {
      throw new Error('expected two MarkIcon svgs');
    }

    const collectIds = (svg: SVGSVGElement) =>
      [...svg.querySelectorAll('[id]')].map((node) => node.id);

    const first = collectIds(firstSvg.element as SVGSVGElement);
    const second = collectIds(secondSvg.element as SVGSVGElement);

    expect(first.length).toBeGreaterThan(0);
    expect(first.filter((id) => second.includes(id))).toEqual([]);
  });
});
