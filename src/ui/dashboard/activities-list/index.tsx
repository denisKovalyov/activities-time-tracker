import { useState } from 'react';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { Reorder } from 'framer-motion';

import { ActivityListItem } from '@/ui/dashboard/activities-list/activity-list-item';
import { useActivitiesOrder } from '@/ui/dashboard/activities-list/use-activities-order';
import type { Activity } from '@/lib/types';

export const ActivitiesList = ({ activities }: { activities: Activity[] }) => {
  const [swiped, setSwiped] = useState<string | null>(null);

  const { router, pathname, searchParams, stringifyQueryParams } =
    useNavigation();
  const reorderMode = Boolean(searchParams.get('reorder'));

  const { activitiesList, isSaving, handleReorder, handleDrop } =
    useActivitiesOrder(activities);

  const handleSwipe = (id: string) => setSwiped(id);
  const handleSwipeCancel = () => setSwiped(() => null);

  const handleReorderMode = () =>
    router.push(`${pathname}?${stringifyQueryParams({ reorder: 'true' })}`);

  const handleEdit = (id: string) =>
    router.push(`${pathname}?${stringifyQueryParams({ editActivity: id })}`);

  const handleRemove = (id: string) =>
    router.push(`${pathname}?${stringifyQueryParams({ removeActivity: id })}`);

  return (
    <div className="mx-auto mt-4 h-full w-full max-w-3xl overflow-x-hidden">
      <Reorder.Group
        onReorder={handleReorder}
        values={activitiesList}
        layoutScroll
      >
        {activitiesList.map((activity) => (
          <ActivityListItem
            key={activity.id}
            activity={activity}
            swiped={swiped === activity.id}
            reorderMode={reorderMode}
            dragDisabled={isSaving}
            onSwipe={handleSwipe}
            onCancelSwipe={handleSwipeCancel}
            onEdit={handleEdit}
            onRemove={handleRemove}
            onReorder={handleReorderMode}
            onDrop={handleDrop}
          />
        ))}
      </Reorder.Group>
    </div>
  );
};
