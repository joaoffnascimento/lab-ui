import { h, icon, setAttribute } from '@joaoffnascimento/lab-ui';
import { button, iconButton, row, specimen } from '../kit.ts';
import { avatar } from './room/parts.ts';
import { portrait } from './room/portrait.ts';

function devices(): HTMLElement {
  const state = (name: 'mic' | 'camera', attribute: string) => {
    const node = iconButton(name, `${name} ${attribute}`);
    setAttribute(node, attribute, true);
    return node;
  };
  const hidden = button('Hidden sheet control');
  hidden.classList.add('lab-sheet-control');
  hidden.hidden = true;
  return specimen('On, off, and a hidden control', [
    row([state('mic', 'data-on'), state('camera', 'data-on'), state('mic', 'data-off'), state('camera', 'data-off')]),
    row([iconButton('edit', 'Rename', 'quiet'), hidden]),
  ]);
}

function actions(labels: ReadonlyArray<readonly ['edit' | 'download' | 'trash', string]>): HTMLElement {
  const buttons = labels.map(([name, label]) => iconButton(name, label, 'quiet'));
  return h('span', { class: 'lab-list__trailing' }, buttons);
}

function item(title: string, count: number): HTMLElement {
  const all = [
    ['edit', `Rename ${title}`],
    ['download', `Download ${title}`],
    ['trash', `Delete ${title}`],
  ] as const;
  const main = h('button', { type: 'button', class: 'lab-list__row', 'aria-current': String(count === 3) }, [
    icon('file'),
    h('span', { class: 'lab-list__main' }, [h('span', { class: 'lab-list__title' }, [title])]),
  ]);
  return h('li', { class: 'lab-list__item' }, [main, actions(all.slice(0, count))]);
}

// Rows that are custom elements: the dividers have to reach them too.
function customRow(text: string): HTMLElement {
  const node = document.createElement('demo-row');
  node.append(h('span', { class: 'lab-list__row' }, [icon('user'), h('span', { class: 'lab-list__title' }, [text])]));
  return node;
}

function lists(): HTMLElement[] {
  const items = [item('one.txt', 1), item('two.txt', 2), item('three.txt', 3)];
  const custom = [customRow('First custom row'), customRow('Second custom row')];
  return [
    specimen('Rows with one to three actions', [h('ul', { class: 'lab-list' }, items)]),
    specimen('Rows that are custom elements', [h('div', { class: 'lab-list' }, custom)]),
  ];
}

function liveRegion(text: string): HTMLElement {
  return h('div', { class: 'lab-banner lab-banner--danger lab-live', role: 'alert' }, [
    icon('alert'),
    h('p', { class: 'lab-banner__message lab-live__text' }, text ? [text] : []),
  ]);
}

function form(): HTMLElement {
  const input = h('input', { class: 'lab-field__control', value: 'ROOM-7F3A' });
  const node = h('form', { class: 'lab-stack' }, [
    liveRegion('This room is full. Try again in a minute.'),
    liveRegion(''),
    h('label', { class: 'lab-field' }, [h('span', { class: 'lab-field__label' }, ['Room to join']), input]),
    row([button('Join', { variant: 'primary' })]),
  ]);
  // The showcase has no server: a submit would reload the page.
  node.addEventListener('submit', (event) => event.preventDefault());
  return specimen('An error of the whole form', [node]);
}

function disclosure(): HTMLElement {
  const details = (title: string, isOpen: boolean) => {
    return h('details', { class: 'lab-details', open: isOpen }, [
      h('summary', {}, [title]),
      h('div', { class: 'lab-details__body lab-muted' }, ['Camera, microphone and speaker of this device.']),
    ]);
  };
  return specimen('Details', [details('Devices', true), details('Advanced', false)]);
}

function tiles(): HTMLElement {
  const badge = (tone: string, name: 'check' | 'alert' | 'offline') => {
    return h('span', { class: `lab-tile__badge lab-tile__badge--${tone}` }, [icon(name)]);
  };
  const picture = portrait('#3b3f63');
  picture.classList.add('lab-tile__media--mirrored');
  const bar = h('figcaption', { class: 'lab-tile__bar lab-on-scene' }, [
    h('span', { class: 'lab-tile__name' }, ['You, mirrored']),
    h('span', { class: 'lab-tile__badges' }, [
      badge('ok', 'check'),
      badge('warn', 'alert'),
      badge('danger', 'offline'),
    ]),
  ]);
  const frame = h('figure', { class: 'lab-tile', 'aria-label': 'You, connection shown' }, [picture, bar]);
  const grid = h('div', { class: 'lab-tile-grid' }, [frame]);
  return specimen('Mirrored tile and connection tones', [grid, row([avatar(PERSON, 'md')])]);
}

const PERSON = { name: 'Lia Campos', initials: 'LC', hue: '#2c4a6b' };

function phone(): HTMLElement {
  const links = ['Studio', 'Rooms'].map((label, index) => {
    return h('a', { href: '#components', 'aria-current': index === 0 ? 'page' : undefined }, [label]);
  });
  const bar = h('div', { class: 'lab-topbar' }, [
    h('span', { class: 'lab-topbar__mark' }, ['two items']),
    h('nav', { class: 'lab-topbar__nav', 'aria-label': 'Two item example' }, links),
  ]);
  const tools = ['mic', 'camera', 'screen', 'record', 'chat', 'users', 'settings', 'expand'] as const;
  const toolbar = h('div', { class: 'lab-toolbar', role: 'toolbar', 'aria-label': 'Wrapping example' }, [
    ...tools.map((name) => iconButton(name, `Example ${name}`)),
  ]);
  return specimen('In a phone width', [h('div', { class: 'phone lab-stack' }, [bar, toolbar])]);
}

// A card that is also a stack, and a button flush against the edges of its panel.
function containers(): HTMLElement[] {
  const card = h('div', { class: 'lab-card lab-stack' }, [
    h('span', { class: 'lab-label' }, ['Card and stack']),
    button('First'),
    button('Second'),
  ]);
  const flush = button('Flush against the panel');
  const panel = h('div', { class: 'lab-panel' }, [flush]);
  return [specimen('A card that stacks', [card]), specimen('Focus at the edge of a panel', [panel])];
}

export function refinementSpecimens(): HTMLElement[] {
  return [devices(), ...lists(), form(), disclosure(), tiles(), phone(), ...containers()];
}
