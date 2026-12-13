import { type PointerEvent, useState } from 'react';
import { Reorder, useDragControls } from 'framer-motion';
import { DotsSixVertical, Play, Stop } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { Skeleton } from '@/ui/common/skeleton';
import { ActivityMenu } from '@/ui/dashboard/activities-list/activity-menu';
import type { ActivityView } from '@/ui/types';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useActivitySeconds, useTimer } from '@/ui/timer/timer-provider';
import { cn } from '@/lib/utils/common';

const OPEN_ACTIONS_CLASSES = cn(
  'flex min-w-0 flex-1 items-center gap-3 rounded-[10px] text-left',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
);
const CARD_CLASSES = cn(
  'group hidden flex-col gap-[18px] rounded-card bg-card p-[18px]',
  'sm:flex',
);
const MOBILE_ROW_CLASSES =
  'flex items-center gap-3 rounded-[14px] bg-card p-2.5 pl-3 sm:hidden';
const ROW_CLASSES =
  'relative flex items-center gap-3 rounded-[14px] border bg-card p-2.5 pl-3';
const ROW_TILE_CLASSES = 'h-12 w-12 rounded-[14px]';
const CARD_TILE_CLASSES = 'h-[52px] w-[52px] rounded-[15px]';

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
        'flex-none text-[15px] tabular-nums sm:text-[26px] sm:font-light',
        running ? 'text-primary' : seconds < 1 && 'text-muted-foreground',
      )}
      suppressHydrationWarning
    >
      {`${h}:${m}:${s}`}
    </span>
  );
};

const ToggleButton = ({
  name,
  running,
  onClick,
  className,
}: {
  name: string;
  running: boolean;
  onClick: () => void;
  className: string;
}) => (
  <Button
    variant={running ? 'default' : 'outline'}
    size="icon"
    className={cn('flex-none rounded-full', className)}
    aria-label={`${running ? 'Stop' : 'Start'} ${name}`}
    onClick={onClick}
  >
    {running ? (
      <Stop weight="fill" size={14} />
    ) : (
      <Play weight="fill" size={14} />
    )}
  </Button>
);

// A card from the `sm` breakpoint, a row on mobile devices
export const ActivityCard = ({
  activity,
  onEdit,
  onReorder,
  onDelete,
  onOpenActions,
}: {
  activity: ActivityView;
  onEdit: () => void;
  onReorder: () => void;
  onDelete: () => void;
  onOpenActions: (opener: HTMLButtonElement) => void;
}) => {
  const { id, name, icon, colorVars } = activity;
  const { activeId, toggle } = useTimer();
  const running = activeId === id;
  const border = running ? 'border-1.5 border-accent shadow-running' : 'border';

  return (
    <li>
      <div className={cn(MOBILE_ROW_CLASSES, border)}>
        <button
          type="button"
          aria-haspopup="dialog"
          className={OPEN_ACTIONS_CLASSES}
          onClick={(event) => {
            const opener = event.currentTarget;
            // The actions sheet on mobile devices hides the page from screen
            // readers, so focus can't stay on this button
            opener.blur();
            onOpenActions(opener);
          }}
        >
          <ActivityTile
            icon={icon}
            colorVars={colorVars}
            iconSize={26}
            className={ROW_TILE_CLASSES}
          />
          <span className="min-w-0 flex-1 truncate text-[15px] font-bold">
            {name}
          </span>
          <ActivityTime activityId={id} running={running} />
        </button>
        <ToggleButton
          name={name}
          running={running}
          className="h-10 w-10"
          onClick={() => toggle(id)}
        />
      </div>

      <div className={cn(CARD_CLASSES, border)}>
        <div className="flex items-center gap-3">
          <ActivityTile
            icon={icon}
            colorVars={colorVars}
            iconSize={30}
            className={CARD_TILE_CLASSES}
          />
          <h3 className="min-w-0 flex-1 text-[17px] font-bold">
            <ActivityName name={name} className="block" />
          </h3>
          <ActivityMenu
            name={name}
            className="reveal-on-hover h-11 w-11"
            onEdit={onEdit}
            onReorder={onReorder}
            onDelete={onDelete}
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <ActivityTime activityId={id} running={running} />
          <ToggleButton
            name={name}
            running={running}
            className="h-11 w-11"
            onClick={() => toggle(id)}
          />
        </div>
      </div>
    </li>
  );
};

export const ActivityCardSkeleton = () => (
  <li>
    <div className={cn(MOBILE_ROW_CLASSES, 'border')}>
      <Skeleton className={ROW_TILE_CLASSES} />
      <Skeleton className="h-4 max-w-28 flex-1" />
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-10 w-10 rounded-full" />
    </div>
    <div className={cn(CARD_CLASSES, 'border')}>
      <div className="flex items-center gap-3">
        <Skeleton className={CARD_TILE_CLASSES} />
        <Skeleton className="h-[18px] w-28" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-11 w-11 rounded-full" />
      </div>
    </div>
  </li>
);

// A row with a drag handle in the reorder mode
export const ReorderableActivity = ({
  activity,
  dragDisabled,
  onDrop,
}: {
  activity: ActivityView;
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
        ROW_CLASSES,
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
