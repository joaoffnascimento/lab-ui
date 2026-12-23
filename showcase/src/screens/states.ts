import { h } from '@joaoffnascimento/lab-ui';
import { button, chip, iconButton, listRow, row, specimen } from '../kit.ts';

const STATES = ['rest', 'hover', 'focus'] as const;

function force<T extends HTMLElement>(node: T, state: (typeof STATES)[number]): T {
  if (state !== 'rest') {
    node.setAttribute('data-force', state);
  }
  return node;
}

function labelled(state: string, content: HTMLElement): HTMLElement {
  return h('div', { class: 'lab-stack' }, [h('p', { class: 'lab-label' }, [state]), content]);
}

function buttons(): HTMLElement {
  const rows = STATES.map((state) => {
    const variants = (['primary', 'ghost', 'quiet', 'danger'] as const).map((variant) => {
      return force(button(variant, { variant }), state);
    });
    return labelled(state, row([...variants, force(iconButton('search', `Search, ${state}`), state)]));
  });
  return specimen('Buttons', rows);
}

function rows(): HTMLElement {
  const items = STATES.map((state) => {
    const node = listRow({ icon: 'file', title: `notes-${state}.txt`, meta: state });
    return h('li', {}, [force(node, state)]);
  });
  return specimen('List rows', [h('ul', { class: 'lab-list' }, items)]);
}

function fields(): HTMLElement {
  const items = STATES.map((state) => {
    const control = h('input', { class: 'lab-field__control', value: 'Marina' });
    return h('label', { class: 'lab-field' }, [
      h('span', { class: 'lab-field__label' }, [`Name, ${state}`]),
      force(control, state),
    ]);
  });
  return specimen('Fields', items);
}

const TONES = ['idle', 'live', 'ok', 'warn', 'danger'];

function withChip(variant: 'primary' | 'ghost' | 'quiet' | 'danger', tone: string): HTMLButtonElement {
  const node = button(variant, { variant });
  node.append(chip(tone, tone));
  return node;
}

function chipsInButtons(): HTMLElement {
  const rows = STATES.map((state) => {
    const tones = TONES.map((tone, index) => {
      const variant = (['ghost', 'quiet', 'danger', 'primary', 'ghost'] as const)[index] ?? 'ghost';
      return force(withChip(variant, tone), state);
    });
    return labelled(state, row(tones));
  });
  return specimen('Labels inside buttons', rows);
}

export function stateSpecimens(): HTMLElement[] {
  return [buttons(), rows(), fields(), chipsInButtons()];
}
