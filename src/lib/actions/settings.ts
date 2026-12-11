'use server';

import bcrypt from 'bcrypt';

import {
  dbChangePassword,
  dbGetUserById,
  dbReplaceEmailVerificationToken,
  dbUpdateUserName,
} from '@/lib/db/users';
import { ChangePasswordSchema, NameSchema } from '@/lib/validation';
import { hashPassword } from '@/lib/actions/auth/utils/hash-password';
import { generateToken } from '@/lib/actions/auth/utils/handle-tokens';
import { sendVerificationEmail } from '@/lib/actions/auth/utils/email-send';
import { EMAIL_RESEND_COOLDOWN } from '@/lib/constants';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { revalidateUserData } from '@/lib/actions/utils/revalidate';
import {
  type ActionResult,
  failure,
  invalidData,
  success,
} from '@/lib/actions/utils/result';

export async function updateName(name: string): Promise<ActionResult> {
  const validatedFields = NameSchema.safeParse({ name });
  if (!validatedFields.success) {
    return invalidData(validatedFields.error.flatten().fieldErrors);
  }

  try {
    const userId = await getUserId();
    await dbUpdateUserName(userId, validatedFields.data.name);
    revalidateUserData();
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}

export async function changePassword(values: {
  currentPassword: string;
  newPassword: string;
}): Promise<ActionResult> {
  const validatedFields = ChangePasswordSchema.safeParse(values);
  if (!validatedFields.success) {
    return invalidData(validatedFields.error.flatten().fieldErrors);
  }
  const { currentPassword, newPassword } = validatedFields.data;

  try {
    const userId = await getUserId();
    const user = await dbGetUserById(userId);
    if (!user) throw new Error('Unauthorized.');

    // Google accounts have no password, so they set one without it
    if (
      user.password &&
      !(await bcrypt.compare(currentPassword, user.password))
    ) {
      return invalidData({
        currentPassword: ['Wrong password'],
      });
    }

    const isChanged = await dbChangePassword(
      userId,
      user.password,
      await hashPassword(newPassword),
    );
    if (!isChanged) {
      return failure(
        new Error('Password was changed meanwhile. Please try again.'),
      );
    }

    revalidateUserData();
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}

// The public restartEmailVerification reports success even when the cooldown
// skips sending, so it doesn't reveal whether an account exists. A signed-in
// user is told about the cooldown instead
export async function resendVerificationEmail(): Promise<ActionResult> {
  try {
    const userId = await getUserId();
    const user = await dbGetUserById(userId);
    if (!user) throw new Error('Unauthorized.');

    if (user.email_verified) {
      revalidateUserData();
      return failure(new Error('Your email is already verified.'));
    }

    const { token, tokenHash } = generateToken();
    const isTokenReplaced = await dbReplaceEmailVerificationToken(
      user.email,
      tokenHash,
    );
    if (!isTokenReplaced) {
      return failure(
        new Error(
          `A verification email was requested less than ${EMAIL_RESEND_COOLDOWN} ago. Check your inbox or try again later.`,
        ),
      );
    }

    await sendVerificationEmail(user.email, token);
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}
