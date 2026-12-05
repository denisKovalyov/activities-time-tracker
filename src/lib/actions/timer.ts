'use server';

import { z } from 'zod';

import { dbStartTimer, dbStopTimer } from '@/lib/db/time-entries';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { revalidateUserData } from '@/lib/actions/utils/revalidate';
import {
  type ActionResult,
  failure,
  success,
} from '@/lib/actions/utils/result';

// When the user clicked (ms). The DB keeps it within limits.
const TimestampSchema = z.number().int().positive();

export async function startTimer(
  activityId: string,
  atTimestamp: number,
): Promise<ActionResult> {
  const validatedId = z.string().uuid().safeParse(activityId);
  if (!validatedId.success) return failure(new Error('Invalid activity.'));
  const validatedTimestamp = TimestampSchema.safeParse(atTimestamp);
  if (!validatedTimestamp.success) return failure(new Error('Invalid time.'));

  try {
    const userId = await getUserId();
    await dbStartTimer(
      userId,
      validatedId.data,
      new Date(validatedTimestamp.data),
    );
    revalidateUserData();
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}

export async function stopTimer(atTimestamp: number): Promise<ActionResult> {
  const validatedTimestamp = TimestampSchema.safeParse(atTimestamp);
  if (!validatedTimestamp.success) return failure(new Error('Invalid time.'));

  try {
    const userId = await getUserId();
    await dbStopTimer(userId, new Date(validatedTimestamp.data));
    revalidateUserData();
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}
