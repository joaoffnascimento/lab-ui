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
  readonly duration?: number;
}

export interface IToaster {
  /** Returns a function that dismisses the message. */
  readonly show: (toast: IToast) => () => void;
}

const DEFAULT_DURATION_MS = 5000;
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

export function createToaster(options: IToasterOptions): IToaster {
  // The region has to exist before the first message, or screen readers miss it.
  const region = h('div', { class: 'lab-toasts', role: 'status', 'aria-live': 'polite' });
  (options.container ?? document.body).append(region);
  const show = (toast: IToast) => {
    const { element, close } = createToast(toast, options.closeLabel);
    const dismiss = () => element.remove();
    close.addEventListener('click', dismiss);
    region.append(element);
    // A failure stays until the reader closes it.
    if (toast.tone !== 'danger') {
      expire(element, options.duration ?? DEFAULT_DURATION_MS, dismiss);
    }
    return dismiss;
  };
  return { show };
}
