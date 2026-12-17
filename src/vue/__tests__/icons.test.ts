import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import type { Component } from 'vue';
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
  ['ArrowUpIcon', ArrowUpIcon],
  ['ArrowDownIcon', ArrowDownIcon],
  ['PriorityHighestIcon', PriorityHighestIcon],
  ['PriorityHighIcon', PriorityHighIcon],
  ['PriorityMediumIcon', PriorityMediumIcon],
  ['PriorityLowIcon', PriorityLowIcon],
  ['PriorityLowestIcon', PriorityLowestIcon],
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
  ['FlagIcon', FlagIcon],
  ['LinkBlocksIcon', LinkBlocksIcon],
  ['LinkDuplicatesIcon', LinkDuplicatesIcon],
  ['CommentIcon', CommentIcon],
  ['ReactionAddIcon', ReactionAddIcon],
  ['SidebarIcon', SidebarIcon],
  ['PinIcon', PinIcon],
  ['BellOffIcon', BellOffIcon],
  ['CopyIcon', CopyIcon],
  ['KeyIcon', KeyIcon],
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
  ['DeletedIcon', DeletedIcon],
  ['OpenFullIcon', OpenFullIcon],
  ['LinkInIcon', LinkInIcon],
  ['PencilIcon', PencilIcon],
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
  it('exports exactly the eighty-four documented icons', async () => {
    const publicApi = await import('../index');

    expect(Object.keys(publicApi).sort()).toEqual([
      'ArchiveIcon',
      'ArrowDownIcon',
      'ArrowIcon',
      'ArrowRightIcon',
      'ArrowUpIcon',
      'AttachIcon',
      'BellIcon',
      'BellOffIcon',
      'BlockedIcon',
      'BoardIcon',
      'BoldIcon',
      'BulletListIcon',
      'ChatIcon',
      'ChatServiceIcon',
      'CheckIcon',
      'ChecklistIcon',
      'CloseIcon',
      'CodeBlockIcon',
      'CodeIcon',
      'CommentIcon',
      'CopyIcon',
      'DeletedIcon',
      'DividerIcon',
      'DocumentIcon',
      'EditIcon',
      'EyeIcon',
      'FileArchiveIcon',
      'FileDocIcon',
      'FileImageIcon',
      'FileOtherIcon',
      'FilePdfIcon',
      'FileSheetIcon',
      'FilterIcon',
      'FlagIcon',
      'GithubIcon',
      'GlowIcon',
      'GoogleIcon',
      'HistoryIcon',
      'HomeIcon',
      'ImageIcon',
      'InfoIcon',
      'ItalicIcon',
      'KeyIcon',
      'KeyboardIcon',
      'LinkBlocksIcon',
      'LinkDuplicatesIcon',
      'LinkIcon',
      'LinkInIcon',
      'LockIcon',
      'LogOutIcon',
      'MarkIcon',
      'MenuIcon',
      'MoreIcon',
      'OpenFullIcon',
      'OrderedListIcon',
      'OrganizationIcon',
      'PageIcon',
      'PencilIcon',
      'PinIcon',
      'PlusIcon',
      'PriorityHighIcon',
      'PriorityHighestIcon',
      'PriorityLowIcon',
      'PriorityLowestIcon',
      'PriorityMediumIcon',
      'QrCodeIcon',
      'QuoteIcon',
      'ReactionAddIcon',
      'RestoreIcon',
      'SearchIcon',
      'SettingsIcon',
      'SidebarIcon',
      'SpaceIcon',
      'StarFilledIcon',
      'StarIcon',
      'StrikeIcon',
      'SystemSettingsIcon',
      'TableIcon',
      'TemplateIcon',
      'TrackerServiceIcon',
      'TrashIcon',
      'TypeBugIcon',
      'TypeEpicIcon',
      'TypeStoryIcon',
      'TypeSubtaskIcon',
      'TypeTaskIcon',
      'UserIcon',
      'WarningIcon',
      'WikiIcon',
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
      ArrowUpIcon,
      ArrowDownIcon,
      PriorityHighestIcon,
      PriorityHighIcon,
      PriorityMediumIcon,
      PriorityLowIcon,
      PriorityLowestIcon,
      TypeEpicIcon,
      TypeStoryIcon,
      TypeTaskIcon,
      TypeBugIcon,
      TypeSubtaskIcon,
      BellIcon,
      BlockedIcon,
      FlagIcon,
      LinkBlocksIcon,
      LinkDuplicatesIcon,
      CommentIcon,
      ReactionAddIcon,
      SidebarIcon,
      PinIcon,
      BellOffIcon,
      CopyIcon,
      KeyIcon,
      WikiIcon,
      SpaceIcon,
      PageIcon,
      StarIcon,
      StarFilledIcon,
      HistoryIcon,
      TrashIcon,
      AttachIcon,
      TemplateIcon,
      LockIcon,
      FilePdfIcon,
      FileImageIcon,
      FileDocIcon,
      FileSheetIcon,
      FileArchiveIcon,
      FileOtherIcon,
      BoldIcon,
      ItalicIcon,
      StrikeIcon,
      CodeIcon,
      BulletListIcon,
      OrderedListIcon,
      ChecklistIcon,
      QuoteIcon,
      CodeBlockIcon,
      TableIcon,
      ImageIcon,
      DividerIcon,
      KeyboardIcon,
      DeletedIcon,
      OpenFullIcon,
      LinkInIcon,
      PencilIcon,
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
