'use server';

import { dbDeleteUser } from '@/lib/db/users';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import {
  type ActionResult,
  failure,
  success,
} from '@/lib/actions/utils/result';

export async function deleteUserData(): Promise<ActionResult> {
  try {
    const userId = await getUserId();
    // ON DELETE CASCADE removes activities and time entries
    await dbDeleteUser(userId);
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}
