import { describe, expect, it } from 'vitest';

import {
  ChangePasswordSchema,
  ChangePasswordWithCurrentSchema,
  NON_LATIN_ERROR,
  SaveNewPasswordSchema,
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
});

describe('change password validation', () => {
  const values = { currentPassword: '', newPassword: 'aA1!aaaa' };

  it('accepts an empty current password for accounts without one', () => {
    expect(ChangePasswordSchema.safeParse(values).success).toBe(true);
  });

  it('requires the current password when the account has one', () => {
    const errors =
      ChangePasswordWithCurrentSchema.safeParse(values).error?.flatten()
        .fieldErrors;

    expect(errors?.currentPassword).toHaveLength(1);
  });
});
