import { describe, it, expect } from 'vitest';
import { getQualityTier } from '../src/lib/quality';

const desktop = { reducedMotion: false, coarsePointer: false, width: 1440, cores: 8, webgl: true };

describe('getQualityTier', () => {
  it('desktop is full', () => expect(getQualityTier(desktop)).toBe('full'));
  it('reduced motion is static even on big desktop', () =>
    expect(getQualityTier({ ...desktop, reducedMotion: true })).toBe('static'));
  it('coarse pointer is lite', () => expect(getQualityTier({ ...desktop, coarsePointer: true })).toBe('lite'));
  it('width 800 is lite', () => expect(getQualityTier({ ...desktop, width: 800 })).toBe('lite'));
  it('4 cores is lite', () => expect(getQualityTier({ ...desktop, cores: 4 })).toBe('lite'));
  it('no webgl is lite', () => expect(getQualityTier({ ...desktop, webgl: false })).toBe('lite'));
});
