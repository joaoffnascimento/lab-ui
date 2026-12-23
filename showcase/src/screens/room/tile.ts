import { h } from '@joaoffnascimento/lab-ui';
import { avatar, summarize, tileBadges } from './parts.ts';
import type { IPerson } from './people.ts';
import { portrait } from './portrait.ts';

export function tile(person: IPerson): HTMLElement {
  const picture = person.isCameraOff ? avatar(person, 'lg') : portrait(person.hue);
  const attributes = {
    class: 'lab-tile',
    'aria-label': summarize(person),
    'data-speaking': person.isSpeaking ? 'true' : undefined,
  };
  return h('figure', attributes, [
    picture,
    h('figcaption', { class: 'lab-tile__bar lab-on-scene' }, [
      h('span', { class: 'lab-tile__name' }, [person.name]),
      tileBadges(person),
    ]),
  ]);
}
