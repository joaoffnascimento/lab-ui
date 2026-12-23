import { createSheet, h } from '@joaoffnascimento/lab-ui';
import { iconButton, listRow } from '../../kit.ts';
import { chat } from './chat.ts';
import { CALL } from './people.ts';

function people(onClose: () => void): HTMLElement[] {
  const close = iconButton('close', 'Close people', 'quiet');
  close.classList.add('lab-sheet-control');
  close.addEventListener('click', onClose);
  const rows = CALL.map((person) => h('li', {}, [listRow({ icon: 'user', title: person.name, meta: 'Online' })]));
  return [
    h('div', { class: 'lab-panel__header' }, [h('h2', { class: 'lab-label' }, ['People']), close]),
    h('ul', { class: 'lab-list' }, rows),
  ];
}

// A console that fills the window, with its panel at the start: a chat.
export function talkScreen(): HTMLElement[] {
  const attributes = { class: 'lab-shell__detail lab-shell__detail--start lab-panel', 'aria-label': 'People' };
  const panel = h('section', attributes);
  const sheet = createSheet(panel);
  panel.append(...people(sheet.close));
  const open = iconButton('users', 'People', 'quiet');
  open.classList.add('lab-sheet-control');
  open.addEventListener('click', sheet.open);
  const conversation = h('div', { class: 'lab-panel' }, chat(sheet.close).slice(1));
  conversation.prepend(
    h('div', { class: 'lab-panel__header' }, [h('h1', { class: 'lab-label' }, ['# storyboard']), open]),
  );
  return [panel, h('div', { class: 'lab-shell__main' }, [conversation])];
}
