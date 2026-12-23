// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { LabElement, NotConnectedError } from '../../element.ts';

class Greeting extends LabElement<string, { builds: number }> {
  build(): void {
    this.context.builds += 1;
    this.append(document.createElement('p'));
  }

  render(name: string): void {
    const paragraph = this.querySelector('p');
    if (paragraph) {
      paragraph.textContent = `Hello ${name}`;
    }
  }

  readContext(): unknown {
    return this.context;
  }
}
customElements.define('test-greeting', Greeting);

const create = () => document.createElement('test-greeting') as Greeting;

describe('LabElement', () => {
  it('should build once even when connected twice', () => {
    const context = { builds: 0 };

    create().connect(context).connect(context);

    expect(context.builds).toBe(1);
  });

  it('should update the nodes it built when rendering', () => {
    const element = create().connect({ builds: 0 });
    const paragraph = element.querySelector('p');

    element.render('Ana');
    element.render('Bia');

    expect(element.querySelector('p')).toBe(paragraph);
    expect(paragraph?.textContent).toBe('Hello Bia');
  });

  it('should fail loudly when the context is read before connect', () => {
    expect(() => create().readContext()).toThrow(NotConnectedError);
  });
});
