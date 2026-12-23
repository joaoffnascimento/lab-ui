// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { bindSlider } from '../../slider.ts';

function range(attributes: Record<string, string>): HTMLInputElement {
  const input = document.createElement('input');
  input.type = 'range';
  for (const [name, value] of Object.entries(attributes)) {
    input.setAttribute(name, value);
  }
  return input;
}

const filled = (input: HTMLInputElement) => input.style.getPropertyValue('--lab-value');

describe('bindSlider', () => {
  it('should follow the value when the reader moves it', () => {
    const input = range({ min: '0', max: '200', value: '50' });
    bindSlider(input);
    const initial = filled(input);

    input.value = '150';
    input.dispatchEvent(new Event('input'));

    expect([initial, filled(input)]).toEqual(['25%', '75%']);
  });

  it('should assume 0 to 100 when no bounds are set', () => {
    const input = range({ value: '40' });

    bindSlider(input);

    expect(filled(input)).toBe('40%');
  });

  it('should stay empty when the range has no width', () => {
    const input = range({ min: '5', max: '5' });

    bindSlider(input);

    expect(filled(input)).toBe('0%');
  });
});
