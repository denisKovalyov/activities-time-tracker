'use server';

import bcrypt from 'bcrypt';

import {
  dbChangePassword,
  dbGetUserById,
  dbUpdateUserName,
} from '@/lib/db/users';
import { ChangePasswordSchema, NameSchema } from '@/lib/validation';
import { hashPassword } from '@/lib/actions/auth/utils/hash-password';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { revalidateUserData } from '@/lib/actions/utils/revalidate';
import {
  type ActionResult,
  failure,
  success,
} from '@/lib/actions/utils/result';

const INVALID_DATA = new Error('Invalid data.');

export async function updateName(name: string): Promise<ActionResult> {
  const validatedFields = NameSchema.safeParse({ name });
  if (!validatedFields.success) {
    return failure(INVALID_DATA, validatedFields.error.flatten().fieldErrors);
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
  password: string;
}): Promise<ActionResult> {
  const validatedFields = ChangePasswordSchema.safeParse(values);
  if (!validatedFields.success) {
    return failure(INVALID_DATA, validatedFields.error.flatten().fieldErrors);
  }
  const { currentPassword, password } = validatedFields.data;

  try {
    const userId = await getUserId();
    const user = await dbGetUserById(userId);
    if (!user) throw new Error('Unauthorized.');

    // Google accounts have no password, so they set one without it
    if (
      user.password &&
      !(await bcrypt.compare(currentPassword, user.password))
    ) {
      return failure(INVALID_DATA, {
        currentPassword: ['Wrong password'],
      });
    }

    const isChanged = await dbChangePassword(
      userId,
      user.password,
      await hashPassword(password),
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
