import { bindSlider, h } from '@joaoffnascimento/lab-ui';
import { button, chip, iconButton, toggle } from '../kit.ts';
import { portrait } from './room/portrait.ts';
import { createScene } from './scene.ts';

function choice(label: string, key: string, isPrimary: boolean): HTMLElement {
  const node = button(label, { variant: isPrimary ? 'primary' : 'ghost' });
  node.append(h('kbd', { class: 'lab-kbd' }, [key]));
  node.setAttribute('aria-keyshortcuts', key);
  return node;
}

function question(): HTMLElement {
  return h('div', { class: 'lab-stage__overlay lab-on-scene question' }, [
    h('div', { class: 'question__head' }, [
      h('h2', {}, ['Someone knocks. Do you open the door?']),
      h('span', { class: 'lab-countdown__value' }, ['00:07']),
    ]),
    h('progress', { class: 'lab-countdown', max: 10, value: 7, 'aria-label': 'Time left to choose' }),
    h('div', { class: 'question__choices' }, [
      choice('Open the door', '1', true),
      choice('Stay very quiet', '2', false),
    ]),
  ]);
}

function volume(): HTMLElement {
  const input = h('input', { type: 'range', class: 'lab-slider playbar__volume', value: 65, 'aria-label': 'Volume' });
  bindSlider(input);
  return input;
}

function mute(): HTMLElement {
  const node = iconButton('volume', 'Mute', 'quiet');
  node.classList.add('playbar__mute');
  return node;
}

function playbar(): HTMLElement {
  return h('div', { class: 'playbar' }, [
    h('progress', { class: 'lab-progress', max: 690, value: 252, 'aria-label': 'Position in the film' }),
    h('div', { class: 'playbar__controls' }, [
      iconButton('pause', 'Pause'),
      mute(),
      volume(),
      h('span', { class: 'playbar__time lab-mono lab-muted' }, ['04:12 / 11:30']),
      toggle('captions', 'Captions', true),
      iconButton('branch', 'Story map', 'quiet'),
      iconButton('expand', 'Full screen', 'quiet'),
    ]),
  ]);
}

function heading(): HTMLElement {
  return h('header', { class: 'stage-heading' }, [
    h('div', { class: 'lab-stack' }, [
      h('p', { class: 'lab-eyebrow' }, ['Chapter 3 of 5']),
      h('h1', {}, ['The night train']),
    ]),
    h('div', { class: 'lab-row' }, [chip('Your choice', 'live'), chip('Path 2 of 7', 'idle')]),
  ]);
}

// The reader's own camera over the experience.
function preview(): HTMLElement {
  return h('figure', { class: 'lab-tile lab-tile--floating', 'aria-label': 'Your camera' }, [
    portrait('#3b3f63'),
    h('figcaption', { class: 'lab-tile__bar lab-on-scene' }, [h('span', { class: 'lab-tile__name' }, ['You'])]),
  ]);
}

export function stageScreen(): HTMLElement {
  const frame = h('div', { class: 'lab-stage' }, [question()]);
  frame.prepend(createScene('A train crossing the mountains at night'));
  frame.append(preview());
  return h('div', { class: 'lab-shell', 'data-layout': 'stage' }, [heading(), frame, playbar()]);
}
