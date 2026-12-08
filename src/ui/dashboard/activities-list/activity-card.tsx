'use client';

import { type PointerEvent, useState } from 'react';
import { Reorder, useDragControls } from 'framer-motion';
import { DotsSixVertical, Play, Stop } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { ActivityMenu } from '@/ui/dashboard/activities-list/activity-menu';
import type { DashboardActivity } from '@/ui/dashboard/types';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useActivitySeconds, useTimer } from '@/ui/timer/timer-provider';
import { cn } from '@/lib/utils/common';

// A separate component, so only it re-renders while the timer runs
const ActivityTime = ({
  activityId,
  running,
}: {
  activityId: string;
  running: boolean;
}) => {
  const seconds = useActivitySeconds(activityId);
  const [h, m, s] = useCalculateTimeValues(seconds);

  return (
    <span
      className={cn(
        'text-[15px] tabular-nums sm:text-[26px] sm:font-light',
        running ? 'text-primary' : seconds < 1 && 'text-muted-foreground',
      )}
      suppressHydrationWarning
    >
      {`${h}:${m}:${s}`}
    </span>
  );
};

export const ActivityCard = ({
  activity,
  onEdit,
  onReorder,
  onRemove,
}: {
  activity: DashboardActivity;
  onEdit: () => void;
  onReorder: () => void;
  onRemove: () => void;
}) => {
  const { id, name, icon, colorVars } = activity;
  const { activeId, toggle } = useTimer();
  const running = activeId === id;

  // Phones: one row. From sm: a card with two rows; `contents` lets the rows'
  // children join the single row on phones.
  return (
    <li
      className={cn(
        'flex items-center gap-3 rounded-[14px] border bg-card p-2.5 pl-3 sm:flex-col sm:items-stretch sm:gap-[18px] sm:rounded-card sm:p-[18px]',
        running && 'border-1.5 border-accent shadow-running',
      )}
    >
      <div className="contents sm:flex sm:items-center sm:gap-3">
        <ActivityTile
          icon={icon}
          colorVars={colorVars}
          iconSize={30}
          className="h-12 w-12 rounded-[14px] sm:h-[52px] sm:w-[52px] sm:rounded-[15px]"
        />
        <h3 className="min-w-0 flex-1 text-[15px] font-bold sm:text-[17px]">
          <ActivityName name={name} className="block" />
        </h3>
        <ActivityMenu
          name={name}
          className="order-last sm:order-none"
          onEdit={onEdit}
          onReorder={onReorder}
          onRemove={onRemove}
        />
      </div>
      <div className="contents sm:flex sm:items-center sm:justify-between sm:gap-3">
        <ActivityTime activityId={id} running={running} />
        <Button
          variant={running ? 'default' : 'outline'}
          size="icon"
          className="h-10 w-10 flex-none rounded-full sm:h-11 sm:w-11"
          aria-label={`${running ? 'Stop' : 'Start'} ${name}`}
          onClick={() => toggle(id)}
        >
          {running ? (
            <Stop weight="fill" size={14} />
          ) : (
            <Play weight="fill" size={14} />
          )}
        </Button>
      </div>
    </li>
  );
};

// A row with a drag handle in the reorder mode
export const ReorderableActivity = ({
  activity,
  dragDisabled,
  onDrop,
}: {
  activity: DashboardActivity;
  dragDisabled: boolean;
  onDrop: () => void;
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const controls = useDragControls();

  const startDrag = (event: PointerEvent<HTMLButtonElement>) =>
    controls.start(event);

  return (
    <Reorder.Item
      value={activity}
      dragListener={false}
      dragControls={controls}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={onDrop}
      onDragTransitionEnd={() => setIsDragging(false)}
      className={cn(
        'relative flex items-center gap-3 rounded-[14px] border bg-card p-2.5 pl-3',
        isDragging && 'z-10 cursor-grabbing shadow-dialog',
      )}
    >
      <ActivityTile
        icon={activity.icon}
        colorVars={activity.colorVars}
        iconSize={22}
        className="h-10 w-10 rounded-xl"
      />
      <span className="min-w-0 flex-1 truncate text-[15px] font-bold">
        {activity.name}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="cursor-grab touch-none"
        aria-label={`Drag ${activity.name}`}
        disabled={dragDisabled}
        onPointerDown={startDrag}
      >
        <DotsSixVertical weight="bold" size={20} />
      </Button>
    </Reorder.Item>
  );
};
