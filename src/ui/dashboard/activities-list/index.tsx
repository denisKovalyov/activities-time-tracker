import { useRef, useState } from 'react';
import { DragDropProvider } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';

import { ActivitiesToolbar } from '@/ui/dashboard/activities-toolbar';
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

// The toolbar and the grid; a fragment, so the dashboard spaces them
export const ActivitiesList = ({
  activities,
  reorderMode,
}: {
  activities: ActivityView[];
  reorderMode: boolean;
}) => {
  const { setQueryParams } = useNavigation();
  const {
    activitiesList,
    isSaving,
    savingId,
    holdSave,
    reorder: moveActivity,
    flush,
  } = useActivitiesOrder(activities);

  const [actionsFor, setActionsFor] = useState<ActivityView | null>(null);
  // The sheet isn't opened by its own trigger, so focus goes back by hand
  const actionsOpener = useRef<HTMLButtonElement | null>(null);

  const open = (param: string, value: string) =>
    setQueryParams({ [param]: value });
  const edit = (id: string) => open('editActivity', id);
  const reorder = () => open('reorder', 'true');
  const confirmDelete = (id: string) => open('deleteActivity', id);

  const toolbar = (
    <ActivitiesToolbar
      count={activitiesList.length}
      reorderMode={reorderMode}
      isSaving={isSaving}
      onDone={flush}
    />
  );

  if (reorderMode) {
    return (
      <>
        {toolbar}
        <DragDropProvider
          onDragStart={holdSave}
          onDragEnd={(event) => {
            const { source } = event.operation;
            if (!isSortable(source)) return;
            const { initialIndex, index } = source;
            moveActivity(initialIndex, event.canceled ? initialIndex : index);
          }}
        >
          <ul className={GRID_CLASSES}>
            {activitiesList.map((activity, index) => (
              <ReorderableActivity
                key={activity.id}
                activity={activity}
                index={index}
                disabled={isSaving}
                showSpinner={activity.id === savingId}
              />
            ))}
          </ul>
        </DragDropProvider>
      </>
    );
  }

  return (
    <>
      {toolbar}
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
