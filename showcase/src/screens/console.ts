import { createSheet, h, type ISheet, icon } from '@joaoffnascimento/lab-ui';
import { button, chip, iconButton, listRow, screenPanel } from '../kit.ts';
import { fileDetail, STATE_CHIPS } from './detail.ts';
import { type ISampleFile, STORED, UPLOADS } from './files.ts';

const FOLDERS = [
  ['folder', 'All files', '128 items'],
  ['camera', 'Recordings', '36 items'],
  ['music', 'Audio', '54 items'],
  ['users', 'Shared with me', '9 items'],
] as const;

function folders(): HTMLElement {
  const items = FOLDERS.map(([name, title, meta], index) => {
    const node = listRow({ icon: name, title, meta });
    node.setAttribute('aria-current', String(index === 0));
    return h('li', {}, [node]);
  });
  return h('nav', { class: 'lab-shell__side lab-panel', 'aria-label': 'Folders' }, [
    h('div', { class: 'lab-panel__header' }, [h('h2', { class: 'lab-label' }, ['Library'])]),
    h('ul', { class: 'lab-list' }, items),
  ]);
}

function uploadRow(file: ISampleFile, onSelect: (node: HTMLElement) => void): HTMLElement {
  const meta = `${file.size} · ${file.percent}% · ${file.detail}`;
  const state = h('span', { class: 'lab-list__trailing' }, [chip(...STATE_CHIPS[file.state])]);
  const node = listRow({ icon: file.icon, title: file.name, meta }, state);
  const kind = file.state === 'failed' ? 'lab-progress lab-progress--danger' : 'lab-progress';
  const bar = { class: `${kind} upload-progress`, max: 100, value: file.percent, 'aria-label': `${file.name} sent` };
  node.querySelector('.lab-list__main')?.append(h('progress', bar));
  node.addEventListener('click', () => onSelect(node));
  return h('li', {}, [node]);
}

function storedTable(): HTMLElement {
  const columns = ['Name', 'Added', 'Size'];
  const head = columns.map((label, index) => {
    const kind = ['', 'lab-table__optional', 'lab-table__number'][index] ?? '';
    return h('th', { class: kind, scope: 'col' }, [label]);
  });
  const rows = STORED.map(([name, added, size]) => {
    return h('tr', {}, [
      h('td', {}, [name]),
      h('td', { class: 'lab-table__optional lab-mono lab-muted' }, [added]),
      h('td', { class: 'lab-table__number' }, [size]),
    ]);
  });
  return h('table', { class: 'lab-table' }, [h('thead', {}, [h('tr', {}, head)]), h('tbody', {}, rows)]);
}

function showDetail(aside: HTMLElement, file: ISampleFile, sheet: ISheet): void {
  aside.replaceChildren(...fileDetail(file, sheet.close));
}

function content(select: (file: ISampleFile, node: HTMLElement) => void): HTMLElement {
  const rows = UPLOADS.map((file) => uploadRow(file, (node) => select(file, node)));
  rows[0]?.querySelector('button')?.setAttribute('aria-current', 'true');
  const upload = button('Upload files', { variant: 'primary', icon: 'upload' });
  return h('div', { class: 'lab-shell__main lab-stack' }, [
    h('h1', { class: 'lab-visually-hidden' }, ['Files']),
    screenPanel('In progress · 3', [h('ul', { class: 'lab-list' }, rows)], upload),
    screenPanel('Stored', [storedTable()], iconButton('search', 'Search files', 'quiet')),
  ]);
}

function markCurrent(main: HTMLElement, node: HTMLElement): void {
  for (const other of main.querySelectorAll('.lab-list__row[aria-current]')) {
    other.removeAttribute('aria-current');
  }
  node.setAttribute('aria-current', 'true');
}

export function consoleScreen(): HTMLElement {
  const aside = h('section', { class: 'lab-shell__detail lab-panel', 'aria-label': 'File details' });
  const sheet = createSheet(aside);
  const main = content((file, node) => {
    markCurrent(main, node);
    showDetail(aside, file, sheet);
    sheet.open();
  });
  const first = UPLOADS[0];
  if (first) {
    showDetail(aside, first, sheet);
  }
  const shell = h('div', { class: 'lab-shell', 'data-layout': 'console' }, [folders(), main, aside]);
  shell.prepend(
    h('span', { class: 'lab-visually-hidden' }, [icon('upload'), 'Uploads keep going if you switch folders']),
  );
  return shell;
}
