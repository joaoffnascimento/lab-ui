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
  opener: HTMLElement | null;
  inert: HTMLElement[];
}

// Everything outside the sheet is made inert, so Tab and screen readers stay inside it.
function findOutside(panel: HTMLElement): HTMLElement[] {
  const parent = panel.parentElement;
  if (!parent || panel === document.body) {
    return [];
  }
  const siblings = [...parent.children].filter((node): node is HTMLElement => {
    return node !== panel && node instanceof HTMLElement && !node.inert;
  });
  return [...siblings, ...findOutside(parent)];
}

function openSheet(state: ISheetState): void {
  if (state.panel.dataset.open === 'true') {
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
  (state.panel.querySelector<HTMLElement>(FOCUSABLE) ?? state.panel).focus();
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

/** Opens and closes the detail panel of a `console` shell where it is shown as a sheet. */
export function createSheet(panel: HTMLElement): ISheet {
  const state: ISheetState = { panel, opener: null, inert: [] };
  setAttribute(panel, 'tabindex', '-1');
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSheet(state);
    }
  });
  // Widening the window puts the panel back in the page, where nothing may stay inert.
  matchMedia(SHEET_QUERY).addEventListener('change', (event) => {
    if (!event.matches) {
      closeSheet(state);
    }
  });
  return { open: () => openSheet(state), close: () => closeSheet(state) };
}
