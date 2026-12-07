import { describe, expect, it } from 'vitest';

import { ASCII_REQUIREMENT, validatePassword } from '@/lib/validation';

describe('validatePassword', () => {
  it('accepts Latin letters, numbers and every special character', () => {
    expect(validatePassword('aA1 !"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~')).toBe(
      undefined,
    );
  });

  it.each([
    ['Cyrillic', 'aA1!aaaaї'],
    ['Chinese', 'aA1!aaaa界'],
    ['an emoji', 'aA1!aaaa🔒'],
  ])('rejects %s', (_, password) => {
    expect(validatePassword(password)).toEqual([ASCII_REQUIREMENT]);
  });
});
