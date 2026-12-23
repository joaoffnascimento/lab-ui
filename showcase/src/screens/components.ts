import { h } from '@joaoffnascimento/lab-ui';
import { pageHeader, section } from '../kit.ts';
import { controlSpecimens } from './controls.ts';
import { dataSpecimens, feedbackSpecimens, iconGrid } from './feedback.ts';
import { refinementSpecimens } from './refinements.ts';
import { gridSpecimens, roomSpecimens } from './rooms.ts';
import { stateSpecimens } from './states.ts';

export function componentsScreen(): HTMLElement {
  return h('div', { class: 'lab-shell' }, [
    pageHeader('Library', 'Components', 'Plain classes on ordinary elements, shown in every state they have.'),
    h('div', { class: 'sections' }, [
      section('Controls', [h('div', { class: 'grid' }, controlSpecimens())]),
      section('Hover and focus', [h('div', { class: 'grid' }, stateSpecimens())]),
      section('Feedback and data', [h('div', { class: 'grid' }, feedbackSpecimens())]),
      section('Rooms', [h('div', { class: 'grid' }, roomSpecimens())]),
      section('Tile grid', gridSpecimens()),
      section('Actions, rows and forms', [h('div', { class: 'grid' }, refinementSpecimens())]),
      section('Rows of things', [h('div', { class: 'grid' }, dataSpecimens())]),
      section('Icons', [iconGrid()]),
    ]),
  ]);
}
