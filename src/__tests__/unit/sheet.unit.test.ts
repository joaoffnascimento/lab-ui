// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createSheet } from '../../sheet.ts';

let media: EventTarget & { matches: boolean };

function setup(hasButton = true) {
  document.body.innerHTML = `<header></header><div><button id="row"></button><aside></aside></div>`;
  const panel = document.querySelector('aside') as HTMLElement;
  if (hasButton) {
    panel.append(document.createElement('button'));
  }
  const opener = document.getElementById('row') as HTMLButtonElement;
  opener.focus();
  return { panel, opener, header: document.querySelector('header') as HTMLElement, sheet: createSheet(panel) };
}

const press = (node: HTMLElement, key: string) => node.dispatchEvent(new KeyboardEvent('keydown', { key }));

beforeEach(() => {
  media = Object.assign(new EventTarget(), { matches: true });
  vi.stubGlobal('matchMedia', () => media);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('createSheet', () => {
  it('should open, move focus inside and make the rest inert', () => {
    const { panel, opener, header, sheet } = setup();

    sheet.open();
    sheet.open();

    expect([panel.dataset.open, panel.getAttribute('role')]).toEqual(['true', 'dialog']);
    expect(document.activeElement).toBe(panel.querySelector('button'));
    expect([opener.inert, header.inert]).toEqual([true, true]);
  });

  it('should focus the panel itself when it has nothing to focus', () => {
    const { panel, sheet } = setup(false);

    sheet.open();

    expect(document.activeElement).toBe(panel);
  });

  it('should skip a disabled control when it moves the focus inside', () => {
    const { panel, sheet } = setup(false);
    panel.innerHTML = '<button disabled></button><button id="next"></button>';

    sheet.open();

    expect(document.activeElement?.id).toBe('next');
  });

  it('should try the next control when one refuses the focus', () => {
    const { panel, sheet } = setup(false);
    panel.innerHTML = '<button id="hidden"></button><button id="next"></button>';
    vi.spyOn(panel.querySelector('#hidden') as HTMLElement, 'focus').mockImplementation(() => undefined);

    sheet.open();

    expect(document.activeElement?.id).toBe('next');
  });

  it('should leave the page alone on a wide screen', () => {
    const { panel, opener, header, sheet } = setup();
    media.matches = false;

    sheet.open();

    expect([panel.dataset.open, panel.getAttribute('role'), header.inert]).toEqual([undefined, null, false]);
    expect(document.activeElement).toBe(opener);
  });

  it('should keep toasts reachable while it is open', () => {
    const { header, sheet } = setup();
    const toasts = document.createElement('div');
    toasts.className = 'lab-toasts';
    document.body.append(toasts);

    sheet.open();

    expect([header.inert, toasts.inert]).toEqual([true, false]);
  });

  it('should restore the page and the focus when Escape is pressed', () => {
    const { panel, opener, header, sheet } = setup();
    sheet.open();

    press(panel, 'a');
    press(panel, 'Escape');

    expect(panel.dataset.open).toBeUndefined();
    expect([document.activeElement, header.inert]).toEqual([opener, false]);
  });

  it('should close when the window becomes wide again', () => {
    const { panel, sheet } = setup();
    sheet.open();

    media.dispatchEvent(Object.assign(new Event('change'), { matches: true }));
    const stayed = panel.dataset.open;
    media.dispatchEvent(Object.assign(new Event('change'), { matches: false }));

    expect([stayed, panel.dataset.open]).toEqual(['true', undefined]);
  });

  it('should do nothing when closed while already closed', () => {
    const { opener, sheet } = setup();

    sheet.close();

    expect(document.activeElement).toBe(opener);
  });

  it('should open a panel that sits directly in the body', () => {
    const panel = document.createElement('aside');
    document.body.replaceChildren(panel);

    createSheet(document.body).open();

    expect(document.body.dataset.open).toBe('true');
  });
});
