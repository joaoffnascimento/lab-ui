export class NotConnectedError extends Error {
  constructor(tag: string) {
    super(`<${tag}> was used before connect(context). Connect it once, then call render(state).`);
    this.name = 'NotConnectedError';
  }
}

/** A custom element that builds its nodes once and then only updates them. */
export abstract class LabElement<TState, TContext = undefined> extends HTMLElement {
  #context: { readonly value: TContext } | undefined;

  connect(context: TContext): this {
    const isFirst = this.#context === undefined;
    this.#context = { value: context };
    if (isFirst) {
      this.build();
    }
    return this;
  }

  protected get context(): TContext {
    if (!this.#context) {
      throw new NotConnectedError(this.localName);
    }
    return this.#context.value;
  }

  protected abstract build(): void;

  abstract render(state: TState): void;
}
