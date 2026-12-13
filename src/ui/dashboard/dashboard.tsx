'use client';

import { LoadingPage } from '@/ui/common/skeleton';
import {
  ActivitiesList,
  ActivitiesListSkeleton,
} from '@/ui/dashboard/activities-list';
import {
  ActivitiesToolbar,
  ActivitiesToolbarSkeleton,
} from '@/ui/dashboard/activities-toolbar';
import {
  DashboardHeader,
  DashboardHeaderSkeleton,
} from '@/ui/dashboard/dashboard-header';
import { useActivitiesOrder } from '@/ui/dashboard/activities-list/use-activities-order';
import { DashboardTracker } from '@/ui/dashboard/dashboard-tracker';
import { EmptyDashboard } from '@/ui/dashboard/empty-dashboard';
import { useHasData } from '@/ui/layout/has-data';
import { TrackerSkeleton } from '@/ui/timer/tracker';
import type { ActivityView } from '@/ui/types';
import { useNavigation } from '@/ui/hooks/use-navigation';
import type { Day } from '@/lib/utils/day';

const DASHBOARD_CLASSES = 'flex flex-col gap-5 md:gap-7';

export const Dashboard = ({
  activities,
  today,
}: {
  activities: ActivityView[];
  today: Day;
}) => {
  const { searchParams } = useNavigation();
  const reorderMode = Boolean(searchParams.get('reorder'));
  const { activitiesList, isSaving, savingId, holdSave, reorder, flush } =
    useActivitiesOrder(activities);

  return (
    <div className={DASHBOARD_CLASSES}>
      <DashboardHeader today={today} />
      <DashboardTracker activities={activities} sticky={!reorderMode} />
      {activities.length ? (
        <>
          <ActivitiesToolbar
            count={activities.length}
            reorderMode={reorderMode}
            isSaving={isSaving}
            onDone={flush}
          />
          <ActivitiesList
            activities={activitiesList}
            reorderMode={reorderMode}
            isSaving={isSaving}
            savingId={savingId}
            onDragStart={holdSave}
            onReorder={reorder}
          />
        </>
      ) : (
        <EmptyDashboard />
      )}
    </div>
  );
};

export const DashboardSkeleton = () => {
  const hasData = useHasData();

  return (
    <LoadingPage className={DASHBOARD_CLASSES}>
      <DashboardHeaderSkeleton />
      {hasData.dashboard ? (
        <>
          <TrackerSkeleton />
          <ActivitiesToolbarSkeleton />
          <ActivitiesListSkeleton />
        </>
      ) : (
        <EmptyDashboard loading />
      )}
    </LoadingPage>
  );
};
