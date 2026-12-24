// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { h, setAttribute, setText, syncList } from '../../dom.ts';

const listOf = (container: Element) => [...container.children].map((child) => child.textContent);
const options = {
  key: (item: string) => item,
  create: (item: string) => h('li', {}, [item]),
};

describe('h', () => {
  it('should set attributes and skip absent children', () => {
    const node = h('button', { type: 'button', disabled: true, title: undefined }, ['Go', null, false, '']);

    expect(node.outerHTML).toBe('<button type="button" disabled="">Go</button>');
  });

  it('should keep markup in a string as text', () => {
    expect(h('p', {}, ['<img src=x>']).children).toHaveLength(0);
  });

  it('should create a bare element when given only a tag', () => {
    expect(h('div').outerHTML).toBe('<div></div>');
  });
});

describe('setAttribute', () => {
  it.each([false, null, undefined])('should remove the attribute when the value is %s', (value) => {
    const node = h('div', { title: 'x' });

    setAttribute(node, 'title', value);

    expect(node.hasAttribute('title')).toBe(false);
  });

  it('should write only when the value changes', () => {
    const node = h('div', { 'data-n': 1 });
    const write = vi.spyOn(node, 'setAttribute');

    setAttribute(node, 'data-n', 1);

    expect(write).not.toHaveBeenCalled();
  });
});

describe('setText', () => {
  it('should leave the node alone when the text is the same', () => {
    const node = h('p', {}, ['same']);
    const before = node.firstChild;

    setText(node, 'same');

    expect(node.firstChild).toBe(before);
  });

  it('should replace the text when it differs', () => {
    const node = h('p', {}, ['old']);

    setText(node, 'new');

    expect(node.textContent).toBe('new');
  });
});

describe('syncList', () => {
  it('should reorder, add and remove keeping the nodes of the items that stay', () => {
    const container = h('ul');
    syncList(container, ['a', 'b', 'c'], options);
    const kept = container.children[2];

    syncList(container, ['c', 'd', 'a'], options);

    expect(listOf(container)).toEqual(['c', 'd', 'a']);
    expect(container.children[0]).toBe(kept);
  });

  it('should drop a child it did not create', () => {
    const container = h('ul', {}, [h('li', {}, ['stray'])]);

    syncList(container, ['a'], options);

    expect(listOf(container)).toEqual(['a']);
  });

  it('should drop every child it did not create, not only the last', () => {
    const container = h('ul', {}, [h('li'), h('li'), h('li')]);

    syncList(container, ['a'], options);

    expect(listOf(container)).toEqual(['a']);
  });

  it('should not grow on each update when two items share a key', () => {
    const container = h('ul');

    syncList(container, ['a', 'a'], options);
    syncList(container, ['a', 'a'], options);
    syncList(container, ['a', 'a'], options);

    expect(listOf(container)).toEqual(['a', 'a']);
  });

  it('should empty the container when there are no items', () => {
    const container = h('ul');
    syncList(container, ['a', 'b'], options);

    syncList(container, [], options);

    expect(container.children).toHaveLength(0);
  });

  it('should update every item when an updater is given', () => {
    const container = h('ul');

    syncList(container, ['a'], { ...options, update: (node, item) => setText(node, item.toUpperCase()) });

    expect(listOf(container)).toEqual(['A']);
  });
});
