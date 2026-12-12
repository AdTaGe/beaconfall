import { describe, it, expect } from 'vitest';
import { validateEmail } from '../src/lib/email';

describe('validateEmail', () => {
  it('trims and lowercases a valid address', () =>
    expect(validateEmail('  Ada@Beacon.EXAMPLE ')).toEqual({ ok: true, value: 'ada@beacon.example' }));
  it('asks for an address when empty', () =>
    expect(validateEmail('')).toEqual({ ok: false, message: 'Enter your email address.' }));
  it('flags an incomplete address', () =>
    expect(validateEmail('ada@')).toEqual({ ok: false, message: 'That address looks incomplete.' }));
});
