import { createSheet, h, icon } from '@joaoffnascimento/lab-ui';
import { button, chip, iconButton, listRow, screenPanel, toggle } from '../../kit.ts';
import { avatar } from './parts.ts';
import { AUDIENCE, HANDS, type IPerson, SPEAKERS } from './people.ts';

function speaker(person: IPerson): HTMLElement {
  const role = person.isHost ? 'Host' : 'Speaker';
  return h('li', { class: 'room-speaker' }, [
    avatar(person, 'lg'),
    h('span', { class: 'lab-list__title' }, [person.name]),
    h('span', { class: 'lab-label' }, [role]),
  ]);
}

function listener(name: string): HTMLElement {
  return h('li', {}, [listRow({ icon: 'user', title: name, meta: 'Listening' })]);
}

function hand(name: string, index: number): HTMLElement {
  const meta = `${index + 1} in line`;
  const invite = button('Invite');
  invite.setAttribute('aria-label', `Invite ${name}`);
  return h('li', { class: 'lab-list__row' }, [
    icon('hand'),
    h('span', { class: 'lab-list__main' }, [
      h('span', { class: 'lab-list__title' }, [name]),
      h('span', { class: 'lab-list__meta' }, [meta]),
    ]),
    invite,
  ]);
}

function queue(onClose: () => void): HTMLElement[] {
  const close = iconButton('close', 'Close raised hands', 'quiet');
  close.classList.add('lab-sheet-control');
  close.addEventListener('click', onClose);
  return [
    h('div', { class: 'lab-panel__header' }, [h('h2', { class: 'lab-label' }, ['Raised hands · 3']), close]),
    h('ol', { class: 'lab-list' }, HANDS.map(hand)),
  ];
}

function controls(openQueue: () => void): HTMLElement {
  const hands = button('3', { icon: 'users' });
  hands.setAttribute('aria-label', 'Raised hands: 3');
  hands.classList.add('lab-sheet-control');
  hands.addEventListener('click', openQueue);
  return h('div', { class: 'lab-toolbar lab-toolbar--dock', role: 'toolbar', 'aria-label': 'Room controls' }, [
    toggle('mic', 'Microphone', false),
    button('Raise hand', { variant: 'primary', icon: 'hand' }),
    hands,
    h('span', { class: 'lab-toolbar__divider', 'aria-hidden': 'true' }),
    iconButton('exit', 'Leave the room', 'danger'),
  ]);
}

export function audioScreen(): HTMLElement[] {
  const panel = h('section', { class: 'lab-shell__detail lab-panel', 'aria-label': 'Raised hands' });
  const sheet = createSheet(panel);
  panel.append(...queue(sheet.close));
  const stage = h('ul', { class: 'room-stage' }, SPEAKERS.map(speaker));
  const main = h('div', { class: 'lab-shell__main lab-stack' }, [
    h('header', { class: 'room-heading' }, [
      h('h1', { class: 'lab-title' }, ['Open mic: first films']),
      chip('On air', 'live'),
    ]),
    screenPanel('On stage', [stage]),
    screenPanel(`Audience · ${AUDIENCE.length}`, [h('ul', { class: 'lab-list' }, AUDIENCE.map(listener))]),
    controls(sheet.open),
  ]);
  return [main, panel];
}
