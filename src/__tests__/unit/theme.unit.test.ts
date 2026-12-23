// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTheme } from '../../theme.ts';

const applied = () => document.documentElement.dataset.theme;

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe('createTheme', () => {
  it('should be dark when nothing was chosen, even if the system asks for light', () => {
    vi.stubGlobal('matchMedia', () => Object.assign(new EventTarget(), { matches: true }));

    const theme = createTheme();

    expect([theme.current(), applied()]).toEqual(['dark', 'dark']);
  });

  it('should apply and remember the choice when set', () => {
    createTheme({ storageKey: 'k' }).set('light');

    expect(applied()).toBe('light');
    expect(createTheme({ storageKey: 'k' }).current()).toBe('light');
  });

  it('should switch back and forth when toggled', () => {
    const theme = createTheme();

    theme.toggle();
    const first = theme.current();
    theme.toggle();

    expect([first, theme.current()]).toEqual(['light', 'dark']);
  });

  it('should tell subscribers about changes until they unsubscribe', () => {
    const theme = createTheme();
    const listener = vi.fn();
    const stop = theme.subscribe(listener);

    theme.set('light');
    stop();
    theme.set('dark');

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('should keep working when storage is refused', () => {
    const refuse = () => {
      throw new Error('refused');
    };
    vi.spyOn(localStorage, 'getItem').mockImplementation(refuse);
    vi.spyOn(localStorage, 'setItem').mockImplementation(refuse);

    const theme = createTheme();
    theme.set('light');

    expect(theme.current()).toBe('light');
  });
});
