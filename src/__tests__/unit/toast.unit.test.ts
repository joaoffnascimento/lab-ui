// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createToaster } from '../../toast.ts';

const region = () => document.querySelector('[role="status"]');

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe('createToaster', () => {
  it('should create the live region before any message', () => {
    createToaster({ closeLabel: 'Close' });

    expect(region()?.getAttribute('aria-live')).toBe('polite');
    expect(region()?.children).toHaveLength(0);
  });

  it('should show a message and remove it after the duration', () => {
    createToaster({ closeLabel: 'Close', duration: 100 }).show({ message: 'Saved', tone: 'ok' });
    const shown = region()?.textContent;

    vi.advanceTimersByTime(100);

    expect(shown).toBe('Saved');
    expect(region()?.children).toHaveLength(0);
  });

  it('should keep a failure until it is closed', () => {
    createToaster({ closeLabel: 'Fechar' }).show({ message: 'Failed', tone: 'danger' });

    vi.advanceTimersByTime(60_000);
    const stayed = region()?.children.length;
    document.querySelector<HTMLButtonElement>('[aria-label="Fechar"]')?.click();

    expect([stayed, region()?.children.length]).toEqual([1, 0]);
  });

  it.each([Number.POSITIVE_INFINITY, 2 ** 31])('should stay until closed when the duration is %s', (duration) => {
    createToaster({ closeLabel: 'Close', duration }).show({ message: 'Saved' });

    vi.advanceTimersByTime(60_000);

    expect(region()?.children).toHaveLength(1);
  });

  it('should give the focus back when it is closed from the keyboard', () => {
    const origin = document.createElement('button');
    document.body.append(origin);
    createToaster({ closeLabel: 'Close' }).show({ message: 'Saved' });
    const close = document.querySelector<HTMLButtonElement>('[aria-label="Close"]');
    origin.focus();

    close?.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: origin }));
    close?.focus();
    close?.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: close }));
    close?.click();

    expect(document.activeElement).toBe(origin);
  });

  it.each([
    ['pointer', 'pointerenter', 'pointerleave'],
    ['focus', 'focusin', 'focusout'],
  ])('should pause while the %s is on it and go on with the time that was left', (_cause, enter, leave) => {
    createToaster({ closeLabel: 'Close', duration: 100 }).show({ message: 'Saved' });
    const toast = region()?.firstElementChild as HTMLElement;
    vi.advanceTimersByTime(60);

    toast.dispatchEvent(new Event(enter));
    vi.advanceTimersByTime(500);
    const held = region()?.children.length;
    toast.dispatchEvent(new Event(leave));
    vi.advanceTimersByTime(39);
    const almost = region()?.children.length;
    vi.advanceTimersByTime(1);

    expect([held, almost, region()?.children.length]).toEqual([1, 1, 0]);
  });

  it('should stay paused until both pointer and focus have left', () => {
    createToaster({ closeLabel: 'Close', duration: 100 }).show({ message: 'Saved' });
    const toast = region()?.firstElementChild as HTMLElement;

    toast.dispatchEvent(new Event('pointerenter'));
    toast.dispatchEvent(new Event('focusin'));
    toast.dispatchEvent(new Event('pointerleave'));
    toast.dispatchEvent(new Event('pointerleave'));
    vi.advanceTimersByTime(500);

    expect(region()?.children).toHaveLength(1);
  });

  it('should dismiss when the returned function is called', () => {
    const container = document.createElement('section');
    const dismiss = createToaster({ closeLabel: 'Close', container }).show({ message: 'Copied' });

    dismiss();

    expect(container.textContent).toBe('');
  });
});
