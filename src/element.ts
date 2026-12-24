export class NotConnectedError extends Error {
  constructor(tag: string) {
    super(`<${tag}> was used before connect(context). Connect it once, then call render(state).`);
    this.name = 'NotConnectedError';
  }
}

// Outside a browser there is no HTMLElement; the fallback only lets the package be imported there.
const ElementBase: typeof HTMLElement = globalThis.HTMLElement ?? (class {} as unknown as typeof HTMLElement);

/** A custom element that builds its nodes once and then only updates them. */
export abstract class LabElement<TState, TContext = undefined> extends ElementBase {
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
