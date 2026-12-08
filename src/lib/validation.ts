import { z } from 'zod';

const ERROR_CODE_CUSTOM = z.ZodIssueCode.custom;
const ERR0R_PREFIX = 'Should have';
export const LENGTH_REQUIREMENT = 'length between 8 and 36 symbols';
export const UPPER_LOWER_CASE_REQUIREMENT =
  'at least one upper and lower case letter';
export const NUMBER_REQUIREMENT = 'at least one number';
export const SPECIAL_CHAR_REQUIREMENT = 'at least one special character';
export const NON_LATIN_ERROR =
  'Only Latin letters, numbers and symbols are allowed';

const REQUIRED_MESSAGE = 'Field should not be empty';

export const SignInSchema = z.object({
  email: z.string().email({
    message: 'Please use valid email',
  }),
  password: z.string().min(8, {
    message: 'Password should have at least 8 symbols',
  }),
});

// Printable ASCII has one byte per symbol, so bcrypt, which ignores everything
// after the first 72 bytes, always gets the whole password
export const hasNonLatin = (password: string) =>
  !/^[\x20-\x7E]*$/.test(password);

const PasswordComplexity = z.string().superRefine((password, ctx) => {
  const length = password.length >= 8 && password.length <= 36;
  const lowerCase = /[a-z]/.test(password);
  const upperCase = /[A-Z]/.test(password);
  const number = /[0-9]/.test(password);
  const specialCharacters = /[`!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?~ ]/.test(
    password,
  );

  if (hasNonLatin(password)) {
    ctx.addIssue({ code: ERROR_CODE_CUSTOM, message: NON_LATIN_ERROR });
  }

  if (!length) {
    ctx.addIssue({
      code: ERROR_CODE_CUSTOM,
      message: `${ERR0R_PREFIX} ${LENGTH_REQUIREMENT}`,
    });
  }

  if (!lowerCase || !upperCase) {
    ctx.addIssue({
      code: ERROR_CODE_CUSTOM,
      message: `${ERR0R_PREFIX} ${UPPER_LOWER_CASE_REQUIREMENT}`,
    });
  }

  if (!number) {
    ctx.addIssue({
      code: ERROR_CODE_CUSTOM,
      message: `${ERR0R_PREFIX} ${NUMBER_REQUIREMENT}`,
    });
  }

  if (!specialCharacters) {
    ctx.addIssue({
      code: ERROR_CODE_CUSTOM,
      message: `${ERR0R_PREFIX} ${SPECIAL_CHAR_REQUIREMENT}`,
    });
  }
});

export const SignUpSchema = z.object({
  email: z.string().email({
    message: 'Please use valid email',
  }),
  password: PasswordComplexity,
});

export type Requirement =
  | typeof LENGTH_REQUIREMENT
  | typeof UPPER_LOWER_CASE_REQUIREMENT
  | typeof NUMBER_REQUIREMENT
  | typeof SPECIAL_CHAR_REQUIREMENT;

export const validatePassword = (password: string) => {
  const validatedFields = PasswordComplexity.safeParse(password);

  if (!validatedFields.success) {
    const prefixLength = ERR0R_PREFIX.length;
    return validatedFields.error
      .flatten()
      .formErrors.filter((message) => message.startsWith(ERR0R_PREFIX))
      .map((message) => message.slice(prefixLength + 1)) as Requirement[];
  }
};

export const SendResetPasswordLinkSchema = SignUpSchema.omit({
  password: true,
});
export const SaveNewPasswordSchema = SignUpSchema.omit({ email: true });
export const ResetPasswordSchema = SignUpSchema.extend({
  token: z.string().min(1),
});
export const EmailSchema = SignUpSchema.pick({ email: true });
export const VerifyEmailSchema = EmailSchema.extend({
  token: z.string().min(1),
});

export const ActivitySchema = z.object({
  name: z.string().min(1, {
    message: REQUIRED_MESSAGE,
  }),
  color: z.string().min(6, {
    message: 'Hex color must be 6 characters long (e.g., FF5733)',
  }),
  icon: z.string().min(2, {
    message: REQUIRED_MESSAGE,
  }),
});

export const EditActivitySchema = ActivitySchema.partial();

export const NameSchema = z.object({
  name: z.string().trim().max(255, {
    message: 'Name should have at most 255 symbols',
  }),
});

// The current password is empty for accounts created with Google
export const ChangePasswordSchema = z
  .object({
    currentPassword: z.string(),
    newPassword: PasswordComplexity,
  })
  .refine(
    ({ currentPassword, newPassword }) => currentPassword !== newPassword,
    {
      message: 'Should differ from the current password',
      path: ['newPassword'],
    },
  );
