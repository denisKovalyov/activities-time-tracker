import { ActivityDialog } from '@/ui/dashboard/activity-dialog';
import { RemoveActivityDialog } from '@/ui/dashboard/remove-activity-dialog';
import { Dashboard } from '@/ui/dashboard/dashboard';
import { dbListActivities } from '@/lib/db/activities';
import { getActivityColorVars } from '@/lib/utils/activity-color';
import { toDay } from '@/lib/utils/day';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { getUserTimeZone } from '@/app/(content)/next-api-helpers';

// The timer and today's totals come from TimerProvider in the layout
export default async function Activities() {
  const [userId, timeZone] = await Promise.all([
    getUserId(),
    getUserTimeZone(),
  ]);
  const activities = (await dbListActivities(userId)).map((activity) => ({
    ...activity,
    colorVars: getActivityColorVars(activity.color),
  }));

  return (
    <>
      <Dashboard activities={activities} today={toDay(new Date(), timeZone)} />
      <ActivityDialog activities={activities} />
      <RemoveActivityDialog activities={activities} />
    </>
  );
}
