'use client';

import { ArrowsDownUp, PencilSimple, Trash } from '@phosphor-icons/react';

import { ActivityTile } from '@/ui/common/activity-tile';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@/ui/common/drawer';
import type { DashboardActivity } from '@/ui/dashboard/types';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useActivitySeconds } from '@/ui/timer/timer-provider';
import { cn } from '@/lib/utils/common';

const TodayTime = ({ activityId }: { activityId: string }) => {
  const [h, m, s] = useCalculateTimeValues(useActivitySeconds(activityId));
  return <>{`Today ${h}:${m}:${s}`}</>;
};

const ITEM =
  'flex min-h-12 w-full items-center gap-3 rounded-xl px-2 text-[15px] font-semibold transition-colors hover:bg-active focus-visible:bg-active focus-visible:outline-none';

// The actions of an activity on mobile devices, with its full name
export const ActivityActionsSheet = ({
  activity,
  onClose,
  onCloseAutoFocus,
  onEdit,
  onReorder,
  onRemove,
}: {
  activity: DashboardActivity | null;
  onClose: () => void;
  onCloseAutoFocus: () => void;
  onEdit: (id: string) => void;
  onReorder: () => void;
  onRemove: (id: string) => void;
}) => {
  const act = (action: () => void) => () => {
    onClose();
    action();
  };

  return (
    <Drawer
      open={activity !== null}
      onOpenChange={(open) => !open && onClose()}
      shouldScaleBackground={false}
    >
      <DrawerContent
        className="px-4 pb-5"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onCloseAutoFocus();
        }}
      >
        {activity && (
          <>
            <div className="mb-1.5 mt-3.5 flex items-center gap-3 border-b pb-3.5">
              <ActivityTile
                icon={activity.icon}
                colorVars={activity.colorVars}
                iconSize={24}
                className="h-[42px] w-[42px] rounded-xl"
              />
              <div className="min-w-0">
                <DrawerTitle className="break-words">
                  {activity.name}
                </DrawerTitle>
                <DrawerDescription className="tabular-nums">
                  <TodayTime activityId={activity.id} />
                </DrawerDescription>
              </div>
            </div>
            <button
              type="button"
              className={ITEM}
              onClick={act(() => onEdit(activity.id))}
            >
              <PencilSimple size={18} />
              Edit
            </button>
            <button type="button" className={ITEM} onClick={act(onReorder)}>
              <ArrowsDownUp size={18} />
              Reorder
            </button>
            <button
              type="button"
              className={cn(ITEM, 'text-destructive')}
              onClick={act(() => onRemove(activity.id))}
            >
              <Trash size={18} />
              Delete
            </button>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
};
