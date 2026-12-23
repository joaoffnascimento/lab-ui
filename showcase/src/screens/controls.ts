import { bindSlider, h, icon } from '@joaoffnascimento/lab-ui';
import { button, type IButtonSpec, iconButton, row, specimen, toggle } from '../kit.ts';

const VARIANTS = ['primary', 'ghost', 'quiet', 'danger'] as const;

function buttonRow(state: string, spec: IButtonSpec): HTMLElement {
  const buttons = VARIANTS.map((variant) => button(variant, { ...spec, variant }));
  return h('div', { class: 'lab-stack' }, [h('p', { class: 'lab-label' }, [state]), row(buttons)]);
}

function buttons(): HTMLElement {
  return specimen('Buttons', [
    buttonRow('Ready', {}),
    buttonRow('Disabled', { isDisabled: true }),
    buttonRow('Busy', { isBusy: true }),
    row([button('With icon', { variant: 'primary', icon: 'play' }), button('With icon', { icon: 'upload' })]),
    row([
      iconButton('search', 'Search'),
      toggle('captions', 'Captions', true),
      toggle('mic', 'Microphone', false),
      iconButton('more', 'More', 'quiet'),
      iconButton('trash', 'Delete', 'danger'),
      h('kbd', { class: 'lab-kbd' }, ['K']),
      h('kbd', { class: 'lab-kbd' }, ['Esc']),
      h('kbd', { class: 'lab-kbd' }, ['Space']),
    ]),
  ]);
}

interface IFieldSpec {
  readonly label: string;
  readonly hint?: string;
  readonly error?: string;
}

function field(spec: IFieldSpec, control: HTMLElement): HTMLElement {
  control.classList.add('lab-field__control');
  if (spec.error) {
    control.setAttribute('aria-invalid', 'true');
  }
  return h('label', { class: 'lab-field' }, [
    h('span', { class: 'lab-field__label' }, [spec.label]),
    control,
    spec.hint ? h('span', { class: 'lab-field__hint' }, [spec.hint]) : null,
    spec.error ? h('span', { class: 'lab-field__error' }, [icon('alert'), spec.error]) : null,
  ]);
}

function fields(): HTMLElement {
  const options = ['1080p', '720p', '480p'].map((value) => h('option', {}, [value]));
  return specimen('Fields', [
    field({ label: 'Display name', hint: 'Shown to the others in the room.' }, h('input', { value: 'Marina' })),
    field({ label: 'Room code', error: 'That code does not exist.' }, h('input', { value: 'ROOM-7F3A' })),
    field({ label: 'Quality' }, h('select', {}, options)),
    field({ label: 'Note' }, h('textarea', { placeholder: 'Say what this recording is about' })),
    field({ label: 'Locked' }, h('input', { disabled: true, value: 'Read only' })),
  ]);
}

function switchControl(label: string, attributes: { checked?: boolean; disabled?: boolean }): HTMLElement {
  const input = h('input', { type: 'checkbox', role: 'switch', ...attributes });
  return h('label', { class: 'lab-switch' }, [input, h('span', {}, [label])]);
}

function segmented(label: string, choices: ReadonlyArray<string>): HTMLElement {
  const items = choices.map((choice, index) => {
    const input = h('input', { type: 'radio', name: label, checked: index === 0, value: choice });
    return h('label', {}, [input, h('span', {}, [choice])]);
  });
  return h('div', { class: 'lab-segmented', role: 'radiogroup', 'aria-label': label }, items);
}

function slider(label: string, value: number, isDisabled: boolean): HTMLElement {
  const input = h('input', { type: 'range', class: 'lab-slider', value, disabled: isDisabled, 'aria-label': label });
  bindSlider(input);
  return input;
}

function choices(): HTMLElement {
  return specimen('Switch, segmented, slider', [
    row([switchControl('Captions', { checked: true }), switchControl('Mirror video', {})]),
    row([switchControl('Unavailable', { disabled: true })]),
    row([segmented('View', ['Grid', 'Speaker', 'List'])]),
    slider('Volume', 70, false),
    slider('Volume, unavailable', 30, true),
  ]);
}

export function controlSpecimens(): HTMLElement[] {
  return [buttons(), fields(), choices()];
}
