import { type EIconName, h, type IChild, icon } from '@joaoffnascimento/lab-ui';

export function section(title: string, children: ReadonlyArray<IChild>): HTMLElement {
  return h('section', { class: 'section', 'aria-label': title }, [
    h('h2', { class: 'lab-eyebrow' }, [title]),
    ...children,
  ]);
}

function frame(heading: HTMLElement, children: ReadonlyArray<IChild>, action?: IChild): HTMLElement {
  return h('div', { class: 'lab-panel' }, [h('div', { class: 'lab-panel__header' }, [heading, action]), ...children]);
}

/** A panel inside a titled section. */
export function panel(title: string, children: ReadonlyArray<IChild>, action?: IChild): HTMLElement {
  return frame(h('h3', { class: 'lab-label' }, [title]), children, action);
}

/** A panel directly under the title of a screen. */
export function screenPanel(title: string, children: ReadonlyArray<IChild>, action?: IChild): HTMLElement {
  return frame(h('h2', { class: 'lab-label' }, [title]), children, action);
}

export function specimen(title: string, children: ReadonlyArray<IChild>): HTMLElement {
  return panel(title, [h('div', { class: 'lab-panel__body specimen' }, children)]);
}

export function row(children: ReadonlyArray<IChild>): HTMLElement {
  return h('div', { class: 'lab-row' }, children);
}

export interface IButtonSpec {
  readonly variant?: 'primary' | 'ghost' | 'quiet' | 'danger';
  readonly icon?: EIconName;
  readonly isDisabled?: boolean;
  readonly isBusy?: boolean;
}

export function button(label: string, spec: IButtonSpec = {}): HTMLButtonElement {
  const variant = spec.variant && spec.variant !== 'ghost' ? ` lab-button--${spec.variant}` : '';
  const attributes = {
    type: 'button',
    class: `lab-button${variant}`,
    disabled: spec.isDisabled,
    'aria-busy': spec.isBusy ? 'true' : undefined,
  };
  return h('button', attributes, [spec.icon ? icon(spec.icon) : null, h('span', {}, [label])]);
}

export function iconButton(name: EIconName, label: string, variant = ''): HTMLButtonElement {
  const modifier = variant ? ` lab-icon-button--${variant}` : '';
  const attributes = { type: 'button', class: `lab-icon-button${modifier}`, 'aria-label': label, title: label };
  return h('button', attributes, [icon(name)]);
}

export function toggle(name: EIconName, label: string, isPressed: boolean): HTMLButtonElement {
  const node = iconButton(name, label);
  node.setAttribute('aria-pressed', String(isPressed));
  node.addEventListener('click', () => {
    node.setAttribute('aria-pressed', String(node.getAttribute('aria-pressed') !== 'true'));
  });
  return node;
}

export function chip(label: string, tone: string): HTMLElement {
  return h('span', { class: `lab-chip lab-chip--${tone}` }, [label]);
}

export function facts(entries: ReadonlyArray<readonly [string, string]>): HTMLElement {
  const nodes = entries.flatMap(([term, value]) => [h('dt', {}, [term]), h('dd', {}, [value])]);
  return h('dl', { class: 'lab-facts' }, nodes);
}

export function listRow(spec: { icon: EIconName; title: string; meta: string }, trailing?: IChild): HTMLElement {
  return h('button', { type: 'button', class: 'lab-list__row' }, [
    icon(spec.icon),
    h('span', { class: 'lab-list__main' }, [
      h('span', { class: 'lab-list__title' }, [spec.title]),
      h('span', { class: 'lab-list__meta' }, [spec.meta]),
    ]),
    trailing,
  ]);
}

export function pageHeader(eyebrow: string, title: string, lede: string): HTMLElement {
  return h('header', { class: 'page-header' }, [
    h('p', { class: 'lab-eyebrow' }, [eyebrow]),
    h('h1', { class: 'lab-display' }, [title]),
    h('p', { class: 'lab-lede' }, [lede]),
  ]);
}
