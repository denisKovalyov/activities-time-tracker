import { describe, expect, it } from 'vitest';

import { LENGTH_REQUIREMENT, validatePassword } from '@/lib/validation';

describe('validatePassword', () => {
  it('accepts 36 Cyrillic and Latin symbols', () => {
    expect(validatePassword('aA1!' + 'ї'.repeat(32))).toBeUndefined();
  });

  it('accepts a password of 72 bytes', () => {
    expect(validatePassword('aA1!' + '界'.repeat(22) + 'XY')).toBeUndefined();
  });

  it('rejects a password over 72 bytes, which bcrypt would cut', () => {
    expect(validatePassword('aA1!' + '界'.repeat(23) + 'X')).toContain(
      LENGTH_REQUIREMENT,
    );
  });
});
