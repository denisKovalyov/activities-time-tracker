import type { MouseEvent } from 'react';
import { useSortable } from '@dnd-kit/react/sortable';
import { DotsSixVertical, Play, Stop } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { Skeleton } from '@/ui/common/skeleton';
import { Spinner } from '@/ui/common/spinner';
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
  'hidden flex-col gap-[18px] rounded-card bg-card p-[18px]',
  'sm:flex',
);
const MOBILE_ROW_CLASSES =
  'flex items-center gap-3 rounded-[14px] bg-card p-2.5 pl-3 sm:hidden';
// A row on mobile devices, a card from the sm breakpoint. @dnd-kit sets
// data-dnd-dragging on the dragged card and data-dnd-placeholder on the
// hidden copy it leaves in the card's slot.
const SORTABLE_CARD_CLASSES = cn(
  'flex flex-wrap items-center gap-3 rounded-[14px] border bg-card p-2.5 pl-3',
  'sm:gap-y-[18px] sm:rounded-card sm:p-[18px]',
  'data-[dnd-dragging]:border-1.5 data-[dnd-dragging]:border-accent',
  'data-[dnd-dragging]:shadow-dialog data-[dnd-dragging]:[rotate:-2deg]',
  'data-[dnd-placeholder]:!visible data-[dnd-placeholder]:border-dashed',
  'data-[dnd-placeholder]:border-chart-bar data-[dnd-placeholder]:bg-transparent',
  '[&[data-dnd-placeholder]>*]:invisible',
);
// A bit slower and softer than the default (250 ms); @dnd-kit skips it when
// the system asks to reduce motion
const SORTABLE_TRANSITION = {
  duration: 350,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

const SORTABLE_TILE_CLASSES = cn(
  'h-12 w-12 rounded-[14px]',
  'sm:h-[52px] sm:w-[52px] sm:rounded-[15px]',
);
const SORTABLE_TIME_CLASSES = cn(
  'text-muted-foreground',
  'sm:order-last sm:flex sm:h-11 sm:basis-full sm:items-center',
);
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

// A card from the `sm` breakpoint, a row on mobile devices. On touch screens
// the card opens the same actions sheet as the row; with a mouse it has a menu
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

  const openActions = (event: MouseEvent<HTMLButtonElement>) => {
    const opener = event.currentTarget;
    // The actions sheet hides the page from screen readers, so focus can't
    // stay on this button
    opener.blur();
    onOpenActions(opener);
  };

  return (
    <li>
      <div className={cn(MOBILE_ROW_CLASSES, border)}>
        <button
          type="button"
          aria-haspopup="dialog"
          className={OPEN_ACTIONS_CLASSES}
          onClick={openActions}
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
        <h3 className="text-[17px] font-bold can-hover:hidden">
          <button
            type="button"
            aria-haspopup="dialog"
            className={cn(OPEN_ACTIONS_CLASSES, 'w-full')}
            onClick={openActions}
          >
            <ActivityTile
              icon={icon}
              colorVars={colorVars}
              iconSize={30}
              className={CARD_TILE_CLASSES}
            />
            <span className="min-w-0 flex-1 truncate">{name}</span>
          </button>
        </h3>
        <div className="hidden items-center gap-3 can-hover:flex">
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
            className="h-11 w-11 text-muted-foreground hover:text-foreground"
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

export const ReorderableActivity = ({
  activity,
  index,
  disabled,
  showSpinner,
}: {
  activity: ActivityView;
  index: number;
  disabled: boolean;
  showSpinner: boolean;
}) => {
  const { id, name, icon, colorVars } = activity;
  const { ref, handleRef } = useSortable({
    id,
    index,
    disabled,
    transition: SORTABLE_TRANSITION,
  });

  return (
    // The ref should be on the grid item itself: @dnd-kit moves it among its
    // siblings while sorting
    <li ref={ref} className={SORTABLE_CARD_CLASSES}>
      <ActivityTile
        icon={icon}
        colorVars={colorVars}
        // Between the row's 26 and the card's 30, as one markup serves both
        iconSize={28}
        className={SORTABLE_TILE_CLASSES}
      />
      <span className="min-w-0 flex-1 truncate text-[15px] font-bold sm:text-[17px]">
        {name}
      </span>
      <span className={SORTABLE_TIME_CLASSES}>
        <ActivityTime activityId={id} running={false} />
      </span>
      {showSpinner && (
        <span role="status" className="sr-only">
          Saving the order
        </span>
      )}
      {/* aria-disabled instead of disabled keeps keyboard focus on the
          handle of the card just dropped; useSortable stops the dragging */}
      <Button
        ref={handleRef}
        variant="ghost"
        size="icon"
        className={cn(
          'h-11 w-11 flex-none cursor-grab touch-none',
          disabled && 'cursor-default',
          disabled && !showSpinner && 'opacity-50',
        )}
        aria-label={`Drag ${name}`}
        aria-disabled={disabled}
      >
        {showSpinner ? (
          <span className="h-5 w-4 text-primary">
            <Spinner />
          </span>
        ) : (
          <DotsSixVertical weight="bold" size={20} />
        )}
      </Button>
    </li>
  );
};
