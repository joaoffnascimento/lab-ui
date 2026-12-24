import { describe, expect, it } from 'vitest';

// This file runs in Node, without a DOM, as a server that renders pages does.
describe('package root', () => {
  it('should be importable where there is no DOM', async () => {
    const root = await import('../../index.ts');

    expect(typeof document).toBe('undefined');
    expect(root.LabElement).toBeTypeOf('function');
  });
});
