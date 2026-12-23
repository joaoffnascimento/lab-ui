// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { type EIconName, ICON_PATHS, icon } from '../../icons.ts';

describe('icon', () => {
  it.each(Object.keys(ICON_PATHS) as EIconName[])('should draw %s with one path per entry', (name) => {
    expect(icon(name).querySelectorAll('path')).toHaveLength(ICON_PATHS[name].length);
  });

  it('should be hidden from screen readers when it has no label', () => {
    expect(icon('play').getAttribute('aria-hidden')).toBe('true');
  });

  it('should be an image with a name when it stands alone', () => {
    const node = icon('play', { label: 'Play' });

    expect([node.getAttribute('role'), node.getAttribute('aria-label')]).toEqual(['img', 'Play']);
  });
});
