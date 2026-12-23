import { type EIconName, h, icon } from '@joaoffnascimento/lab-ui';
import { button, iconButton, row, specimen } from '../kit.ts';
import { avatar } from './room/parts.ts';
import { CALL, SPEAKERS } from './room/people.ts';
import { tile } from './room/tile.ts';

interface IBanner {
  readonly tone: string;
  readonly icon: EIconName;
  readonly title: string;
  readonly text: string;
  readonly action?: string;
  readonly role: 'status' | 'alert';
}

const BANNERS: ReadonlyArray<IBanner> = [
  { tone: '', icon: 'info', title: 'Muted on entry.', text: 'The host set this room up so.', role: 'status' },
  { tone: 'ok', icon: 'check', title: 'Back online.', text: 'Nothing was lost.', role: 'status' },
  { tone: 'warn', icon: 'offline', title: 'Reconnecting.', text: 'Your messages wait here.', role: 'status' },
  { tone: 'danger', icon: 'mic-off', title: 'No microphone.', text: 'Allow it.', action: 'Try again', role: 'alert' },
];

function banner(spec: IBanner): HTMLElement {
  const tone = spec.tone ? ` lab-banner--${spec.tone}` : '';
  const action = spec.action ? button(spec.action) : null;
  action?.classList.add('lab-banner__action');
  return h('div', { class: `lab-banner${tone}`, role: spec.role }, [
    icon(spec.icon),
    h('p', { class: 'lab-banner__message' }, [h('strong', {}, [spec.title]), ` ${spec.text}`]),
    action,
  ]);
}

function avatars(): HTMLElement {
  const sizes = (['sm', 'md', 'lg'] as const).map((size, index) => {
    return avatar(SPEAKERS[index] ?? SPEAKERS[0] ?? { name: '', initials: '', hue: '' }, size);
  });
  return specimen('Avatars: three sizes, speaking, muted, host', [row(sizes)]);
}

function composers(): HTMLElement {
  const composer = (label: string, state: { disabled?: boolean; busy?: boolean }) => {
    const input = { class: 'lab-composer__input', 'aria-label': label, placeholder: label, disabled: state.disabled };
    const send = iconButton('send', `Send, ${label}`, 'quiet');
    send.disabled = state.disabled ?? false;
    if (state.busy) {
      send.setAttribute('aria-busy', 'true');
    }
    return h('div', { class: 'lab-composer' }, [h('input', input), send]);
  };
  return specimen('Composer: ready, busy, disabled', [
    composer('Write a message', {}),
    composer('Sending', { busy: true }),
    composer('Disconnected', { disabled: true }),
  ]);
}

export function roomSpecimens(): HTMLElement[] {
  return [specimen('Banners', BANNERS.map(banner)), avatars(), composers()];
}

function spotlight(): HTMLElement {
  const share = tile({ ...CALL[1], name: 'Rafael’s screen', initials: 'RN', hue: '#1d2a3f' });
  share.setAttribute('data-presenting', 'true');
  const strip = { class: 'lab-tile-strip', tabindex: 0, 'aria-label': 'Other people', role: 'group' };
  return h('div', { class: 'lab-tile-grid lab-tile-grid--spotlight' }, [share, h('div', strip, CALL.map(tile))]);
}

export function gridSpecimens(): HTMLElement[] {
  const two = h('div', { class: 'lab-tile-grid' }, CALL.slice(0, 2).map(tile));
  return [h('div', { class: 'grid' }, [specimen('Two', [two]), specimen('Spotlight and strip', [spotlight()])])];
}
