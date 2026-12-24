import { createCountdown } from './countdown.ts';
import { h, setText } from './dom.ts';
import { type EIconName, icon } from './icons.ts';

export type EToastTone = 'info' | 'ok' | 'warn' | 'danger';

export interface IToast {
  readonly message: string;
  readonly tone?: EToastTone;
}

export interface IToasterOptions {
  /** Accessible name of the close button, in the language of the page. */
  readonly closeLabel: string;
  readonly container?: HTMLElement;
  /** Milliseconds; `Infinity` keeps every message until it is closed. */
  readonly duration?: number;
}

export interface IToaster {
  /** Returns a function that dismisses the message. */
  readonly show: (toast: IToast) => () => void;
}

const DEFAULT_DURATION_MS = 5000;
// setTimeout holds a 32-bit delay and fires at once above it.
const MAX_DURATION_MS = 2 ** 31 - 1;
const TONE_ICONS: Record<EToastTone, EIconName> = { info: 'info', ok: 'check', warn: 'alert', danger: 'alert' };

function createToast(toast: IToast, closeLabel: string) {
  const tone = toast.tone ?? 'info';
  const message = h('span', { class: 'lab-toast__message' });
  const close = h('button', { type: 'button', class: 'lab-icon-button lab-icon-button--quiet' }, [icon('close')]);
  close.setAttribute('aria-label', closeLabel);
  const element = h('div', { class: `lab-toast lab-toast--${tone}` }, [icon(TONE_ICONS[tone]), message, close]);
  setText(message, toast.message);
  return { element, close };
}

// Someone reading or about to press the button must not have the message vanish under them.
function expire(element: HTMLElement, duration: number, dismiss: () => void): void {
  const countdown = createCountdown(duration, dismiss);
  element.addEventListener('pointerenter', () => countdown.hold('pointer'));
  element.addEventListener('pointerleave', () => countdown.release('pointer'));
  element.addEventListener('focusin', () => countdown.hold('focus'));
  element.addEventListener('focusout', () => countdown.release('focus'));
}

// Removing the focused button would send a keyboard reader back to the top of the page.
function createDismiss(element: HTMLElement): () => void {
  let origin: EventTarget | null = null;
  element.addEventListener('focusin', (event) => {
    if (!element.contains(event.relatedTarget as Node | null)) {
      origin = event.relatedTarget;
    }
  });
  return () => {
    const hadFocus = element.contains(document.activeElement);
    element.remove();
    if (hadFocus && origin instanceof HTMLElement) {
      origin.focus();
    }
  };
}

export function createToaster(options: IToasterOptions): IToaster {
  // The region has to exist before the first message, or screen readers miss it.
  const region = h('div', { class: 'lab-toasts', role: 'status', 'aria-live': 'polite' });
  (options.container ?? document.body).append(region);
  const duration = options.duration ?? DEFAULT_DURATION_MS;
  const show = (toast: IToast) => {
    const { element, close } = createToast(toast, options.closeLabel);
    const dismiss = createDismiss(element);
    close.addEventListener('click', dismiss);
    region.append(element);
    // A failure stays until the reader closes it.
    if (toast.tone !== 'danger' && duration <= MAX_DURATION_MS) {
      expire(element, duration, dismiss);
    }
    return dismiss;
  };
  return { show };
}
