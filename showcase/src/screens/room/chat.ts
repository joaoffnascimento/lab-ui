import { h, icon } from '@joaoffnascimento/lab-ui';
import { iconButton } from '../../kit.ts';
import { type IMessage, MESSAGES } from './people.ts';

function message(entry: IMessage): HTMLElement {
  const kind = `${entry.isOwn ? ' lab-message--own' : ''}${entry.isFollow ? ' lab-message--follow' : ''}`;
  return h('article', { class: `lab-message${kind}` }, [
    h('header', { class: 'lab-message__header' }, [
      h('span', { class: 'lab-message__author' }, [entry.author]),
      h('time', { class: 'lab-message__time' }, [entry.time]),
    ]),
    h('p', { class: 'lab-message__body' }, [entry.body]),
  ]);
}

function typing(): HTMLElement {
  const dots = h('span', { class: 'lab-typing__dots', 'aria-hidden': 'true' }, [h('i'), h('i'), h('i')]);
  return h('p', { class: 'lab-typing' }, [dots, 'Marina is typing']);
}

function composer(): HTMLElement {
  const attributes = { class: 'lab-composer__input', placeholder: 'Write a message', 'aria-label': 'Message' };
  const send = iconButton('send', 'Send', 'quiet');
  send.type = 'submit';
  const form = h('form', { class: 'lab-composer' }, [h('input', attributes), send]);
  // The showcase has no server: a submit would reload the page.
  form.addEventListener('submit', (event) => event.preventDefault());
  return form;
}

// The skeleton goes inside the log, so it keeps the column of the messages it stands for.
function skeleton(): HTMLElement {
  const bones = ['lab-skeleton--short', '', 'lab-skeleton--title', 'lab-skeleton--short'].map((kind) => {
    return h('span', { class: `lab-skeleton ${kind}` });
  });
  return h('div', { class: 'lab-stack', 'aria-hidden': 'true' }, bones);
}

export function chat(onClose: () => void): HTMLElement[] {
  const close = iconButton('close', 'Close conversation', 'quiet');
  close.classList.add('lab-sheet-control');
  close.addEventListener('click', onClose);
  const system = h('p', { class: 'lab-message lab-message--system' }, [icon('users'), 'Júlia Prado joined · 14:01']);
  const log = { class: 'lab-messages', role: 'log', 'aria-label': 'Conversation', tabindex: 0 };
  return [
    h('div', { class: 'lab-panel__header' }, [h('h2', { class: 'lab-label' }, ['Conversation']), close]),
    h('div', log, location.search.includes('loading') ? [skeleton()] : [system, ...MESSAGES.map(message)]),
    typing(),
    h('div', { class: 'room-composer' }, [composer()]),
  ];
}
