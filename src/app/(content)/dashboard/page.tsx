import { ActivityDialog } from '@/ui/dashboard/activity-dialog';
import { RemoveActivityDialog } from '@/ui/dashboard/remove-activity-dialog';
import { DashboardWrapper } from '@/ui/dashboard/dashboard-wrapper';
import { dbListActivities } from '@/lib/db/activities';
import { getUserId } from '@/lib/actions/utils/get-user-id';

// The timer and today's totals come from TimerProvider in the layout
export default async function Activities() {
  const activities = await dbListActivities(await getUserId());

  return (
    <>
      <DashboardWrapper activities={activities} />
      <ActivityDialog activities={activities} />
      <RemoveActivityDialog activities={activities} />
    </>
  );
}
