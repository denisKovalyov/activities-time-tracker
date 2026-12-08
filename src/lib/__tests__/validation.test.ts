import { describe, expect, it } from 'vitest';

import {
  NON_LATIN_ERROR,
  SaveNewPasswordSchema,
  validatePassword,
} from '@/lib/validation';

const passwordErrors = (password: string) =>
  SaveNewPasswordSchema.safeParse({ password }).error?.flatten().fieldErrors
    .password;

describe('password validation', () => {
  it('accepts Latin letters, numbers and every special character', () => {
    expect(
      passwordErrors('aA1 !"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~'),
    ).toBeUndefined();
  });

  it.each([
    ['Cyrillic', 'aA1!aaaaї'],
    ['Chinese', 'aA1!aaaa界'],
    ['an emoji', 'aA1!aaaa🔒'],
  ])('rejects %s', (_, password) => {
    expect(passwordErrors(password)).toEqual([NON_LATIN_ERROR]);
  });

  it('keeps the non-Latin error out of the tooltip requirements', () => {
    expect(validatePassword('aA1!aaaaї')).toEqual([]);
  });
});
