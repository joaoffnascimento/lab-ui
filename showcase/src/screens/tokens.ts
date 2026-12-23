import { h } from '@joaoffnascimento/lab-ui';
import { pageHeader, section, specimen } from '../kit.ts';

const COLOURS = [
  'bg',
  'surface',
  'surface-raised',
  'line',
  'line-strong',
  'line-field',
  'muted',
  'text',
  'text-strong',
  'accent',
  'accent-text',
  'accent-soft',
  'accent-line',
  'ok',
  'warn',
  'danger',
  'info',
];
const SIZES = ['display', '3xl', '2xl', 'xl', 'lg', 'md', 'sm', 'xs'];

function swatch(name: string): HTMLElement {
  const colour = h('div', { class: 'swatch__color' });
  // Set through the object model: a style attribute would need the policy to allow inline styles.
  colour.style.background = `var(--lab-${name})`;
  return h('div', { class: 'swatch' }, [colour, h('span', { class: 'lab-mono lab-muted' }, [name])]);
}

function sizeSample(size: string): HTMLElement {
  const sample = h('p', {}, [`${size} — Quiet, precise, one accent`]);
  sample.style.fontSize = `var(--lab-text-${size})`;
  sample.style.lineHeight = '1.3';
  return sample;
}

function voices(): HTMLElement {
  return h('div', { class: 'grid' }, [
    specimen('Sans, for reading and titles', [
      h('p', { class: 'lab-title' }, ['The content is the hero']),
      h('p', {}, ['Instrument Sans carries sentences and very large titles. Ação, coração, informações.']),
    ]),
    specimen('Mono, for labels and numbers', [
      h('p', { class: 'lab-label' }, ['Elapsed · size · code']),
      h('p', { class: 'lab-mono' }, ['04:12 / 11:30 · 1.25 GiB · ROOM-7F3A · 0O1lI']),
    ]),
  ]);
}

export function tokensScreen(): HTMLElement {
  return h('div', { class: 'lab-shell' }, [
    pageHeader('Foundations', 'Tokens', 'Every colour, size and space a project uses. It sets one: its accent.'),
    h('div', { class: 'sections' }, [
      section('Colour', [h('div', { class: 'grid grid--narrow' }, COLOURS.map(swatch))]),
      section('Two voices', [voices()]),
      section('Type scale', [specimen('Sizes', SIZES.map(sizeSample))]),
    ]),
  ]);
}
