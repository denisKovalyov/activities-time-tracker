'use client';

import { Reorder } from 'framer-motion';

import {
  ActivityCard,
  ReorderableActivity,
} from '@/ui/dashboard/activities-list/activity-card';
import { useActivitiesOrder } from '@/ui/dashboard/activities-list/use-activities-order';
import type { DashboardActivity } from '@/ui/dashboard/types';
import { useNavigation } from '@/ui/hooks/use-navigation';

export const ActivitiesList = ({
  activities,
  reorderMode,
}: {
  activities: DashboardActivity[];
  reorderMode: boolean;
}) => {
  const { router, pathname, stringifyQueryParams } = useNavigation();
  const { activitiesList, isSaving, handleReorder, handleDrop } =
    useActivitiesOrder(activities);

  const open = (param: string, value: string) =>
    router.push(`${pathname}?${stringifyQueryParams({ [param]: value })}`);

  // framer-motion reorders along one axis only, so the grid becomes a column
  if (reorderMode) {
    return (
      <Reorder.Group
        values={activitiesList}
        onReorder={handleReorder}
        layoutScroll
        className="flex max-w-2xl flex-col gap-2"
      >
        {activitiesList.map((activity) => (
          <ReorderableActivity
            key={activity.id}
            activity={activity}
            dragDisabled={isSaving}
            onDrop={handleDrop}
          />
        ))}
      </Reorder.Group>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] sm:gap-4">
      {activitiesList.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onEdit={() => open('editActivity', activity.id)}
          onReorder={() => open('reorder', 'true')}
          onRemove={() => open('removeActivity', activity.id)}
        />
      ))}
    </ul>
  );
};
