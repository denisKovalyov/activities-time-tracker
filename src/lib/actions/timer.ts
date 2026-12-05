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
const TimestampSchema = z.number().int().positive({ message: 'Invalid time.' });

const StartTimerSchema = z.object({
  activityId: z.string().uuid({ message: 'Invalid activity.' }),
  atTimestamp: TimestampSchema,
});

const firstIssue = (error: z.ZodError) => new Error(error.issues[0].message);

export async function startTimer(
  activityId: string,
  atTimestamp: number,
): Promise<ActionResult> {
  const validated = StartTimerSchema.safeParse({ activityId, atTimestamp });
  if (!validated.success) return failure(firstIssue(validated.error));

  try {
    const userId = await getUserId();
    await dbStartTimer(
      userId,
      validated.data.activityId,
      new Date(validated.data.atTimestamp),
    );
    revalidateUserData();
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}

export async function stopTimer(atTimestamp: number): Promise<ActionResult> {
  const validated = TimestampSchema.safeParse(atTimestamp);
  if (!validated.success) return failure(firstIssue(validated.error));

  try {
    const userId = await getUserId();
    await dbStopTimer(userId, new Date(validated.data));
    revalidateUserData();
    return success(undefined);
  } catch (error) {
    return failure(error);
  }
}
