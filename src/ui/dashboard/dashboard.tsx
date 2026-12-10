'use client';

import { ActivitiesList } from '@/ui/dashboard/activities-list';
import { ActivitiesToolbar } from '@/ui/dashboard/activities-toolbar';
import { DashboardHeader } from '@/ui/dashboard/dashboard-header';
import { DashboardTracker } from '@/ui/dashboard/dashboard-tracker';
import { EmptyDashboard } from '@/ui/dashboard/empty-dashboard';
import type { ActivityView } from '@/ui/types';
import { useNavigation } from '@/ui/hooks/use-navigation';
import type { Day } from '@/lib/utils/day';

export const Dashboard = ({
  activities,
  today,
}: {
  activities: ActivityView[];
  today: Day;
}) => {
  const { searchParams } = useNavigation();
  const reorderMode = Boolean(searchParams.get('reorder'));

  return (
    <div className="flex flex-col gap-5 md:gap-7">
      <DashboardHeader today={today} />
      <DashboardTracker activities={activities} />
      {activities.length ? (
        <>
          <ActivitiesToolbar
            count={activities.length}
            reorderMode={reorderMode}
          />
          <ActivitiesList activities={activities} reorderMode={reorderMode} />
        </>
      ) : (
        <EmptyDashboard />
      )}
    </div>
  );
};
