import { h } from '@joaoffnascimento/lab-ui';
import { button, chip, facts, iconButton, row } from '../kit.ts';
import type { ISampleFile } from './files.ts';

export const STATE_CHIPS: Record<ISampleFile['state'], readonly [string, string]> = {
  uploading: ['Uploading', 'live'],
  paused: ['Paused', 'warn'],
  done: ['Stored', 'ok'],
  failed: ['Failed', 'danger'],
};

export function fileDetail(file: ISampleFile, onClose: () => void): HTMLElement[] {
  const close = iconButton('close', 'Close details', 'quiet');
  close.classList.add('lab-sheet-control');
  close.addEventListener('click', onClose);
  return [
    h('div', { class: 'lab-panel__header' }, [h('h2', { class: 'lab-label' }, ['Details']), close]),
    h('div', { class: 'lab-panel__body lab-stack' }, [
      h('div', { class: 'detail-head' }, [h('h3', { class: 'lab-title' }, [file.name])]),
      row([chip(...STATE_CHIPS[file.state])]),
      facts([
        ['Size', file.size],
        ['Sent', `${file.percent}%`],
        ['Parts', `${Math.ceil(file.percent / 8)} of 13`],
        ['Checksum', 'sha256 9f2c…a41e'],
      ]),
      h('div', { class: 'lab-stack' }, [
        button('Copy link', { icon: 'link' }),
        button('Cancel upload', { variant: 'danger' }),
      ]),
    ]),
  ];
}
