import { describe, it, expect } from 'vitest';
import { lampMask, lampRevealAll } from '../src/lib/lamp';

describe('lampMask', () => {
  it('centres a circle of the given radius on the point', () =>
    expect(lampMask(10, 20, 240)).toContain('circle 240px at 10px 20px'));
  it('is a radial-gradient for mask-image', () => expect(lampMask(0, 0, 100)).toMatch(/^radial-gradient\(/));
});

describe('lampRevealAll', () => {
  it('static tier reveals all', () => expect(lampRevealAll('static', true)).toBe(true));
  it('lite tier reveals all', () => expect(lampRevealAll('lite', true)).toBe(true));
  it('coverage without pointer reveals all', () => expect(lampRevealAll('full', false)).toBe(true));
  it('full tier with a pointer uses the lamp', () => expect(lampRevealAll('full', true)).toBe(false));
});
