import { h, icon } from '@joaoffnascimento/lab-ui';
import { ICON_OF_BADGE, type IPerson } from './people.ts';

function badge(kind: keyof typeof ICON_OF_BADGE, className: string): HTMLElement {
  const [name] = ICON_OF_BADGE[kind];
  return h('span', { class: className }, [icon(name)]);
}

/** What a screen reader hears, since the ring and the badges are only visual. */
export function summarize(person: IPerson): string {
  const states = [
    person.isHost ? ICON_OF_BADGE.host[1] : '',
    person.isSpeaking ? 'Speaking' : '',
    person.isMuted ? ICON_OF_BADGE.muted[1] : '',
  ];
  return [person.name, ...states].filter(Boolean).join(', ');
}

export function avatar(person: IPerson, size: 'sm' | 'md' | 'lg'): HTMLElement {
  const muted = person.isMuted ? badge('muted', 'lab-avatar__badge lab-avatar__badge--danger') : null;
  const host = person.isHost && !person.isMuted ? badge('host', 'lab-avatar__badge lab-avatar__badge--accent') : null;
  const attributes = {
    class: `lab-avatar lab-avatar--${size}`,
    role: 'img',
    'aria-label': summarize(person),
    'data-speaking': person.isSpeaking ? 'true' : undefined,
  };
  return h('span', attributes, [h('span', { 'aria-hidden': 'true' }, [person.initials]), muted, host]);
}

export function tileBadges(person: IPerson): HTMLElement {
  return h('span', { class: 'lab-tile__badges', 'aria-hidden': 'true' }, [
    person.isHost ? badge('host', 'lab-tile__badge lab-tile__badge--accent') : null,
    person.isMuted ? badge('muted', 'lab-tile__badge lab-tile__badge--danger') : null,
  ]);
}
