import { describe, it, expect } from 'vitest';
import { tideState } from '../src/lib/tide';

describe('tideState', () => {
  it('starts dry with the first event next', () => expect(tideState(0, 7)).toEqual({ level: 0, drowned: 0, next: 0 }));
  it('half tide drowns three of seven', () => expect(tideState(0.5, 7).drowned).toBe(3));
  it('clamps above 1: all drowned, none next', () => expect(tideState(1.2, 7)).toEqual({ level: 1, drowned: 7, next: -1 }));
  it('clamps below 0', () => expect(tideState(-1, 7).level).toBe(0));
});
