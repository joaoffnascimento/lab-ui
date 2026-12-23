export type ETheme = 'dark' | 'light';

export interface IThemeOptions {
  readonly storageKey?: string;
  readonly root?: HTMLElement;
}

export interface ITheme {
  readonly current: () => ETheme;
  readonly set: (theme: ETheme) => void;
  readonly toggle: () => void;
  readonly subscribe: (listener: () => void) => () => void;
}

interface IThemeState {
  theme: ETheme;
  readonly key: string;
  readonly root: HTMLElement;
  readonly listeners: Set<() => void>;
}

const DEFAULT_KEY = 'lab.theme';

// Dark unless the reader chose light here before: the system preference does not decide.
function read(key: string): ETheme {
  try {
    return localStorage.getItem(key) === 'light' ? 'light' : 'dark';
  } catch {
    // Storage is refused in some private windows; the default is the right answer there.
    return 'dark';
  }
}

function write(key: string, theme: ETheme): void {
  try {
    localStorage.setItem(key, theme);
  } catch {
    // Same reason as read(): the choice then lasts for this visit only.
  }
}

function change(state: IThemeState, theme: ETheme): void {
  state.theme = theme;
  write(state.key, theme);
  state.root.dataset.theme = theme;
  for (const listener of state.listeners) {
    listener();
  }
}

export function createTheme(options: IThemeOptions = {}): ITheme {
  const key = options.storageKey ?? DEFAULT_KEY;
  const root = options.root ?? document.documentElement;
  const state: IThemeState = { key, root, theme: read(key), listeners: new Set() };
  root.dataset.theme = state.theme;
  return {
    current: () => state.theme,
    set: (theme) => change(state, theme),
    toggle: () => change(state, state.theme === 'dark' ? 'light' : 'dark'),
    subscribe: (listener) => {
      state.listeners.add(listener);
      return () => state.listeners.delete(listener);
    },
  };
}
