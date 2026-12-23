import { createToaster, type EIconName, h, ICON_PATHS, type IToaster, icon } from '@joaoffnascimento/lab-ui';
import { button, chip, listRow, row, specimen } from '../kit.ts';

function status(): HTMLElement {
  return specimen('Status', [
    row([chip('Live', 'live'), chip('Ready', 'ok'), chip('Slow link', 'warn'), chip('Failed', 'danger')]),
    row([chip('Idle', 'idle')]),
  ]);
}

function cards(): HTMLElement {
  const card = (label: string, value: string, extra: Record<string, string | boolean>) => {
    return h('button', { type: 'button', class: 'lab-card', ...extra }, [
      h('span', { class: 'lab-label' }, [label]),
      h('span', { class: 'lab-card__value' }, [value]),
    ]);
  };
  return specimen('Cards', [
    card('Listeners', '1 284', {}),
    card('Selected', '42 ms', { 'aria-pressed': 'true' }),
    card('Unavailable', '—', { disabled: true }),
  ]);
}

function progress(): HTMLElement {
  const bar = (label: string, attributes: Record<string, string | number>) => {
    return h('progress', { class: 'lab-progress', max: 100, 'aria-label': label, ...attributes });
  };
  return specimen('Progress, countdown, meter', [
    bar('Upload', { value: 62 }),
    bar('Upload finished', { value: 100, class: 'lab-progress lab-progress--ok' }),
    bar('Upload failed', { value: 34, class: 'lab-progress lab-progress--danger' }),
    bar('Preparing', {}),
    row([h('span', { class: 'lab-countdown__value' }, ['00:07']), h('span', { class: 'lab-label' }, ['left'])]),
    h('progress', { class: 'lab-countdown', max: 10, value: 7, 'aria-label': 'Time to answer' }),
    h('progress', { class: 'lab-countdown', max: 10, value: 2, 'data-urgent': 'true', 'aria-label': 'Hurry' }),
    h('meter', { class: 'lab-meter', min: 0, max: 100, value: 64, 'aria-label': 'Microphone level' }),
  ]);
}

function emptyState(spec: { icon: EIconName; title: string; text: string; action: string }): HTMLElement {
  const kind = spec.icon === 'alert' ? ' lab-empty__icon--error' : '';
  return h('div', { class: 'lab-empty' }, [
    h('span', { class: `lab-empty__icon${kind}` }, [icon(spec.icon)]),
    h('h4', {}, [spec.title]),
    h('p', {}, [spec.text]),
    button(spec.action),
  ]);
}

function skeleton(): HTMLElement {
  const bone = (modifier: string) => h('span', { class: `lab-skeleton ${modifier}` });
  return h('div', { class: 'lab-stack', role: 'status', 'aria-label': 'Loading' }, [
    bone('lab-skeleton--title'),
    bone(''),
    bone('lab-skeleton--short'),
    bone('lab-skeleton--block'),
  ]);
}

function faces(): HTMLElement[] {
  const empty = { icon: 'folder', title: 'Nothing here yet', text: 'Drop a file to start.', action: 'Choose' } as const;
  const error = {
    icon: 'alert',
    title: 'Could not load',
    text: 'The server did not answer.',
    action: 'Retry',
  } as const;
  return [
    specimen('Loading', [skeleton()]),
    specimen('Empty', [emptyState(empty)]),
    specimen('Error', [emptyState(error)]),
  ];
}

function dialog(): HTMLElement[] {
  const cancel = button('Keep it', { variant: 'quiet' });
  const confirm = button('Delete recording', { variant: 'danger', icon: 'trash' });
  const node = h('dialog', { class: 'lab-dialog', 'aria-labelledby': 'dialog-title' }, [
    h('h2', { id: 'dialog-title' }, ['Delete this recording?']),
    h('p', { class: 'lab-muted' }, ['It is removed for everyone. This cannot be undone.']),
    h('div', { class: 'lab-dialog__actions' }, [cancel, confirm]),
  ]);
  const open = button('Open dialog', { icon: 'info' });
  open.addEventListener('click', () => node.showModal());
  for (const action of [cancel, confirm]) {
    action.addEventListener('click', () => node.close());
  }
  return [open, node];
}

function toasts(toaster: IToaster): HTMLElement[] {
  const samples = [
    ['Info', 'Link copied', 'info'],
    ['Success', 'Upload finished', 'ok'],
    ['Warning', 'Your connection is slow', 'warn'],
    ['Failure', 'The recording could not be saved', 'danger'],
  ] as const;
  return samples.map(([label, message, tone]) => {
    const trigger = button(label);
    trigger.addEventListener('click', () => toaster.show({ message, tone }));
    return trigger;
  });
}

function overlays(): HTMLElement {
  const toaster = createToaster({ closeLabel: 'Close' });
  return specimen('Dialog and toasts', [row(dialog()), row(toasts(toaster))]);
}

function lists(): HTMLElement[] {
  const list = h('ul', { class: 'lab-list' }, [
    h('li', {}, [listRow({ icon: 'file', title: 'interview.webm', meta: '48 MB · 12:40' })]),
    h('li', {}, [listRow({ icon: 'music', title: 'intro-theme.ogg', meta: '2.1 MB · 00:31' })]),
  ]);
  list.querySelector('button')?.setAttribute('aria-pressed', 'true');
  return [specimen('List', [list]), specimen('Table', [table()])];
}

function table(): HTMLElement {
  const head = ['Listener', 'City', 'Delay'].map((label, index) => {
    const kind = index === 1 ? 'lab-table__optional' : index === 2 ? 'lab-table__number' : '';
    return h('th', { class: kind, scope: 'col' }, [label]);
  });
  const rows = [
    ['ana', 'Recife', '42 ms'],
    ['bruno', 'Natal', '58 ms'],
    ['caio', 'Manaus', '131 ms'],
  ].map(([name, city, delay], index) => {
    return h('tr', { 'aria-selected': index === 1 ? 'true' : undefined }, [
      h('td', {}, [name ?? '']),
      h('td', { class: 'lab-table__optional' }, [city ?? '']),
      h('td', { class: 'lab-table__number' }, [delay ?? '']),
    ]);
  });
  return h('table', { class: 'lab-table' }, [h('thead', {}, [h('tr', {}, head)]), h('tbody', {}, rows)]);
}

function icons(): HTMLElement {
  const tiles = (Object.keys(ICON_PATHS) as EIconName[]).map((name) => {
    return h('div', { class: 'icon-tile' }, [icon(name), name]);
  });
  return h('div', { class: 'grid grid--narrow' }, tiles);
}

export function feedbackSpecimens(): HTMLElement[] {
  return [status(), cards(), progress(), overlays(), ...faces()];
}

export { icons as iconGrid, lists as dataSpecimens };
