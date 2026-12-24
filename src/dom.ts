export type IChild = Node | string | false | null | undefined;
export type IAttributeValue = string | number | boolean | null | undefined;
export type IAttributes = Readonly<Record<string, IAttributeValue>>;

export interface IListOptions<TItem, TElement extends Element> {
  readonly key: (item: TItem) => string;
  readonly create: (item: TItem) => TElement;
  readonly update?: (element: TElement, item: TItem) => void;
}

/** `false`, `null` and `undefined` remove the attribute; `true` sets it empty. */
export function setAttribute(element: Element, name: string, value: IAttributeValue): void {
  if (value === false || value === null || value === undefined) {
    element.removeAttribute(name);
    return;
  }
  const text = value === true ? '' : String(value);
  if (element.getAttribute(name) !== text) {
    element.setAttribute(name, text);
  }
}

// Writing the same text again would restart live region announcements and drop the selection.
export function setText(node: Node, text: string): void {
  if (node.textContent !== text) {
    node.textContent = text;
  }
}

function isRendered(child: IChild): child is Node | string {
  return child !== false && child !== null && child !== undefined;
}

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attributes: IAttributes = {},
  children: ReadonlyArray<IChild> = [],
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    setAttribute(element, name, value);
  }
  // Strings become text nodes, so data can never be parsed as markup.
  element.append(...children.filter(isRendered));
  return element;
}

function takeByKey(container: Element): Map<string, Element> {
  return new Map([...container.children].map((child) => [child.getAttribute('data-key') ?? '', child]));
}

/** Matches the children of `container` to `items` by key, moving nodes instead of rebuilding them. */
export function syncList<TItem, TElement extends Element>(
  container: Element,
  items: ReadonlyArray<TItem>,
  options: IListOptions<TItem, TElement>,
): void {
  const existing = takeByKey(container);
  items.forEach((item, index) => {
    const key = options.key(item);
    const element = (existing.get(key) as TElement | undefined) ?? options.create(item);
    existing.delete(key);
    element.setAttribute('data-key', key);
    options.update?.(element, item);
    // Moving a node that is already in place would blur it.
    if (container.children[index] !== element) {
      container.insertBefore(element, container.children[index] ?? null);
    }
  });
  // Every item is in place by now, so whatever is left at the end is stale, with or without a key.
  while (container.children.length > items.length) {
    container.lastElementChild?.remove();
  }
}
