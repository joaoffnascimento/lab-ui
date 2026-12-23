import { h } from '@joaoffnascimento/lab-ui';
import { audioScreen } from './audio.ts';
import { callScreen } from './call.ts';
import { talkScreen } from './talk.ts';

const KINDS = { call: callScreen, audio: audioScreen, talk: talkScreen };
type EKind = keyof typeof KINDS;
const LABELS: Record<EKind, string> = { call: 'Video call', audio: 'Audio room', talk: 'Chat' };

function picker(current: EKind): HTMLElement {
  const links = (Object.keys(KINDS) as EKind[]).map((kind) => {
    const attributes = { class: 'lab-button lab-button--quiet', href: `#room/${kind}` };
    return h('a', { ...attributes, 'aria-current': kind === current ? 'true' : undefined }, [LABELS[kind]]);
  });
  return h('nav', { class: 'room-picker', 'aria-label': 'Kind of room' }, links);
}

export function roomScreen(hash: string): HTMLElement {
  const asked = hash.split('/')[1] ?? '';
  const current = asked in KINDS ? (asked as EKind) : 'call';
  const modifier = current === 'talk' ? ' lab-shell--fill' : '';
  const shell = h('div', { class: `lab-shell${modifier}`, 'data-layout': 'console' }, KINDS[current]());
  return h('div', { class: 'room' }, [picker(current), shell]);
}
