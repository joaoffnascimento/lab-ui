import { createSheet, type EIconName, h, icon, setAttribute } from '@joaoffnascimento/lab-ui';
import { button, chip, iconButton } from '../../kit.ts';
import { chat } from './chat.ts';
import { CALL } from './people.ts';
import { tile } from './tile.ts';

function recording(): HTMLElement {
  return h('div', { class: 'lab-banner lab-banner--danger', role: 'status' }, [
    icon('record'),
    h('p', { class: 'lab-banner__message' }, [h('strong', {}, ['Recording.']), ' Everyone in the room was told.']),
    h('span', { class: 'lab-chip lab-chip--live lab-chip--danger' }, ['12:47']),
  ]);
}

// The look comes from data-on and data-off, so a project is free to give aria-pressed its own meaning.
function device(name: EIconName, label: string, state: 'on' | 'off' | 'idle'): HTMLElement {
  const node = iconButton(name, `${label}${state === 'idle' ? '' : `, ${state}`}`);
  setAttribute(node, 'data-on', state === 'on');
  setAttribute(node, 'data-off', state === 'off');
  return node;
}

function controls(openChat: () => void): HTMLElement {
  const chatButton = iconButton('chat', 'Conversation');
  chatButton.classList.add('lab-sheet-control');
  chatButton.addEventListener('click', openChat);
  const leave = iconButton('exit', 'Leave the call', 'danger');
  return h('div', { class: 'lab-toolbar lab-toolbar--dock', role: 'toolbar', 'aria-label': 'Call controls' }, [
    device('mic', 'Microphone', 'on'),
    device('camera', 'Camera', 'off'),
    device('screen', 'Share screen', 'idle'),
    device('record', 'Record', 'on'),
    chatButton,
    h('span', { class: 'lab-toolbar__divider', 'aria-hidden': 'true' }),
    leave,
  ]);
}

function heading(): HTMLElement {
  return h('header', { class: 'room-heading' }, [
    h('h1', { class: 'lab-title' }, ['Storyboard review']),
    h('div', { class: 'lab-row' }, [chip(`${CALL.length} people`, 'idle'), button('Copy invite', { icon: 'link' })]),
  ]);
}

export function callScreen(): HTMLElement[] {
  const panel = h('section', { class: 'lab-shell__detail lab-panel room-chat', 'aria-label': 'Conversation' });
  const sheet = createSheet(panel);
  panel.append(...chat(sheet.close));
  const main = h('div', { class: 'lab-shell__main lab-stack' }, [
    heading(),
    recording(),
    h('div', { class: 'lab-tile-grid' }, CALL.map(tile)),
    controls(sheet.open),
  ]);
  return [main, panel];
}
