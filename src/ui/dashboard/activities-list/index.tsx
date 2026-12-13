import { useRef, useState } from 'react';
import { Reorder } from 'framer-motion';

import { ActivityActionsSheet } from '@/ui/dashboard/activities-list/activity-actions-sheet';
import {
  ActivityCard,
  ActivityCardSkeleton,
  ReorderableActivity,
} from '@/ui/dashboard/activities-list/activity-card';
import { useActivitiesOrder } from '@/ui/dashboard/activities-list/use-activities-order';
import type { ActivityView } from '@/ui/types';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { cn } from '@/lib/utils/common';

const GRID_CLASSES = cn(
  'grid grid-cols-1 gap-2',
  'sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] sm:gap-4',
);

export const ActivitiesList = ({
  activities,
  reorderMode,
}: {
  activities: ActivityView[];
  reorderMode: boolean;
}) => {
  const { setQueryParams } = useNavigation();
  const { activitiesList, isSaving, handleReorder, handleDrop } =
    useActivitiesOrder(activities);

  const [actionsFor, setActionsFor] = useState<ActivityView | null>(null);
  // The sheet isn't opened by its own trigger, so focus goes back by hand
  const actionsOpener = useRef<HTMLButtonElement | null>(null);

  const open = (param: string, value: string) =>
    setQueryParams({ [param]: value });
  const edit = (id: string) => open('editActivity', id);
  const reorder = () => open('reorder', 'true');
  const confirmDelete = (id: string) => open('deleteActivity', id);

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
    <>
      <ul className={GRID_CLASSES}>
        {activitiesList.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            onEdit={() => edit(activity.id)}
            onReorder={reorder}
            onDelete={() => confirmDelete(activity.id)}
            onOpenActions={(opener) => {
              actionsOpener.current = opener;
              setActionsFor(activity);
            }}
          />
        ))}
      </ul>
      <ActivityActionsSheet
        activity={actionsFor}
        onClose={() => setActionsFor(null)}
        onCloseAutoFocus={() => actionsOpener.current?.focus()}
        onEdit={edit}
        onReorder={reorder}
        onDelete={confirmDelete}
      />
    </>
  );
};

const SKELETON_CARDS = 6;

export const ActivitiesListSkeleton = () => (
  <ul className={GRID_CLASSES}>
    {Array.from({ length: SKELETON_CARDS }, (_, index) => (
      <ActivityCardSkeleton key={index} />
    ))}
  </ul>
);
