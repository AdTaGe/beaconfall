import { describe, it, expect } from 'vitest';
import { creatures, litLamps } from '../src/content/creatures';

describe('creatures', () => {
  it('lists the six creatures in copy order', () => {
    expect(creatures.map((c) => c.name)).toEqual(['The Tidemother', 'Gaunt Choir', 'Wickmoth', 'Saltjaw', 'Hollow Warden', 'Rustcrown']);
  });
  it('lights one lamp per threat step', () => {
    expect([litLamps('Lamp'), litLamps('Ember'), litLamps('Dark')]).toEqual([1, 2, 3]);
  });
});
