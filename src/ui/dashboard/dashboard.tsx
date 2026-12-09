'use client';

import { FolderOpen } from '@phosphor-icons/react';

import { EmptyState } from '@/ui/common/empty-state';
import { ActivitiesList } from '@/ui/dashboard/activities-list';
import { ActivitiesToolbar } from '@/ui/dashboard/activities-toolbar';
import { DashboardHeader } from '@/ui/dashboard/dashboard-header';
import { RunningCard } from '@/ui/dashboard/running-card';
import type { DashboardActivity } from '@/ui/dashboard/types';
import { useNavigation } from '@/ui/hooks/use-navigation';
import type { Day } from '@/lib/utils/day';

export const Dashboard = ({
  activities,
  today,
}: {
  activities: DashboardActivity[];
  today: Day;
}) => {
  const { searchParams } = useNavigation();
  const reorderMode = Boolean(searchParams.get('reorder'));

  return (
    <div className="flex flex-col gap-5 md:gap-7">
      <DashboardHeader today={today} />
      {activities.length > 0 && (
        <>
          <RunningCard activities={activities} />
          <hr />
        </>
      )}
      <ActivitiesToolbar count={activities.length} reorderMode={reorderMode} />
      {activities.length ? (
        <ActivitiesList activities={activities} reorderMode={reorderMode} />
      ) : (
        <EmptyState
          icon={FolderOpen}
          text="You don't have any activities yet"
        />
      )}
    </div>
  );
};
