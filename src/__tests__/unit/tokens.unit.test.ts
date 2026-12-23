import { describe, expect, it } from 'vitest';
import { contrast, tokenNumber, tokenPair, toOklch } from '../helpers/color.ts';

// The seven project accents, plus dark ones nobody uses yet, so the derivation holds for any choice.
const ACCENTS = ['#ffd166', '#ff8c42', '#4f8cff', '#5eead4', '#ff5d73', '#a78bfa', '#f472b6', '#0b2a6f', '#6d28d9'];
const LIGHT_CEILING = tokenNumber(/min\(l, ([\d.]+)\) c h/);
const DARK_FLOOR = tokenNumber(/max\(l, ([\d.]+)\) c h/);
const INK_THRESHOLD = tokenNumber(/clamp\(0, \(([\d.]+) - l\) \* 1000/);
const SURFACES = ['--lab-bg', '--lab-surface', '--lab-surface-raised'].map(tokenPair);
const TEXTS = ['--lab-text', '--lab-muted', '--lab-ok', '--lab-warn', '--lab-danger', '--lab-info'];

describe('--lab-accent-text', () => {
  it.each(ACCENTS)('should reach 4.5:1 on every light surface for %s', (accent) => {
    const source = toOklch(accent);
    const text = { ...source, l: Math.min(source.l, LIGHT_CEILING) };

    expect(Math.min(...SURFACES.map((surface) => contrast(text, surface.light)))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(ACCENTS)('should reach 4.5:1 on every dark surface for %s', (accent) => {
    const source = toOklch(accent);
    const text = { ...source, l: Math.max(source.l, DARK_FLOOR) };

    expect(Math.min(...SURFACES.map((surface) => contrast(text, surface.dark)))).toBeGreaterThanOrEqual(4.5);
  });
});

describe('--lab-accent-ink', () => {
  it.each(ACCENTS)('should reach 4.5:1 on a button filled with %s', (accent) => {
    const ink = toOklch(accent).l < INK_THRESHOLD ? '#ffffff' : '#000000';

    expect(contrast(ink, accent)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('--lab-line-field', () => {
  it('should reach 3:1 against every surface a control can sit on, in both themes', () => {
    const line = tokenPair('--lab-line-field');

    for (const surface of [...SURFACES, tokenPair('--lab-surface-sunken')]) {
      expect(contrast(line.light, surface.light)).toBeGreaterThanOrEqual(3);
      expect(contrast(line.dark, surface.dark)).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('text and status colours', () => {
  it.each(TEXTS)('should reach 4.5:1 for %s on every surface of both themes', (name) => {
    const color = tokenPair(name);

    for (const surface of SURFACES) {
      expect(contrast(color.light, surface.light)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(color.dark, surface.dark)).toBeGreaterThanOrEqual(4.5);
    }
  });
});

// A chip paints 8% of its own colour over the surface: the label has to pass on that, not on the page.
describe('lab-chip', () => {
  const surface = tokenPair('--lab-surface');
  const mix = (color: string, base: string) => {
    const channel = (hex: string, at: number) => Number.parseInt(hex.slice(at, at + 2), 16);
    const mixed = [1, 3, 5].map((at) => Math.round(channel(color, at) * 0.08 + channel(base, at) * 0.92));
    return `#${mixed.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
  };

  it.each(['--lab-muted', '--lab-ok', '--lab-warn', '--lab-danger'])('should read %s on its own tint', (name) => {
    const color = tokenPair(name);

    expect(contrast(color.light, mix(color.light, surface.light))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(color.dark, mix(color.dark, surface.dark))).toBeGreaterThanOrEqual(4.5);
  });
});
