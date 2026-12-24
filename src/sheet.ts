import { setAttribute } from './dom.ts';

// The width under which shell.css turns the detail panel into a sheet.
const SHEET_QUERY = '(max-width: 68.6875rem)';
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export interface ISheet {
  readonly open: () => void;
  readonly close: () => void;
}

interface ISheetState {
  readonly panel: HTMLElement;
  readonly media: MediaQueryList;
  opener: HTMLElement | null;
  inert: HTMLElement[];
}

// Everything outside the sheet is made inert, so Tab and screen readers stay inside it. Toasts float above
// the sheet and have to be read and closed, so they stay reachable.
function findOutside(panel: HTMLElement): HTMLElement[] {
  const parent = panel.parentElement;
  if (!parent || panel === document.body) {
    return [];
  }
  const siblings = [...parent.children].filter((node): node is HTMLElement => {
    return node !== panel && node instanceof HTMLElement && !node.inert && !node.matches('.lab-toasts');
  });
  return [...siblings, ...findOutside(parent)];
}

// A control can match the selector and still refuse the focus, for example when it is disabled or hidden.
function focusFirst(panel: HTMLElement): void {
  for (const control of panel.querySelectorAll<HTMLElement>(FOCUSABLE)) {
    control.focus();
    if (document.activeElement === control) {
      return;
    }
  }
  panel.focus();
}

function openSheet(state: ISheetState): void {
  // On a wide screen the panel is part of the page: nothing to open, and nothing may become inert.
  if (!state.media.matches || state.panel.dataset.open === 'true') {
    return;
  }
  state.opener = document.activeElement as HTMLElement | null;
  state.inert = findOutside(state.panel);
  for (const node of state.inert) {
    node.inert = true;
  }
  // Announced as a dialog only while it behaves as one.
  setAttribute(state.panel, 'data-open', 'true');
  setAttribute(state.panel, 'role', 'dialog');
  setAttribute(state.panel, 'aria-modal', 'true');
  focusFirst(state.panel);
}

function closeSheet(state: ISheetState): void {
  if (state.panel.dataset.open !== 'true') {
    return;
  }
  setAttribute(state.panel, 'data-open', false);
  setAttribute(state.panel, 'role', false);
  setAttribute(state.panel, 'aria-modal', false);
  for (const node of state.inert) {
    node.inert = false;
  }
  state.opener?.focus();
}

/** Opens and closes the detail panel of a `console` shell where it is shown as a sheet; elsewhere `open` does nothing. */
export function createSheet(panel: HTMLElement): ISheet {
  const media = matchMedia(SHEET_QUERY);
  const state: ISheetState = { panel, media, opener: null, inert: [] };
  setAttribute(panel, 'tabindex', '-1');
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSheet(state);
    }
  });
  // Widening the window puts the panel back in the page, where nothing may stay inert.
  media.addEventListener('change', (event) => {
    if (!event.matches) {
      closeSheet(state);
    }
  });
  return { open: () => openSheet(state), close: () => closeSheet(state) };
}
