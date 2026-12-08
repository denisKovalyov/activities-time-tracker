'use client';

import { type CSSProperties, type MouseEvent, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Stop } from '@phosphor-icons/react';

import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/ui/common/tooltip';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useIsTruncated } from '@/ui/hooks/use-is-truncated';
import { useRunningActivitySeconds, useTimer } from '@/ui/timer/timer-provider';
import { PROTECTED_ROUTES } from '@/lib/routes';
import type { Activity } from '@/lib/types';
import { cn } from '@/lib/utils/common';

export type MiniTrackerActivity = Pick<Activity, 'id' | 'name' | 'icon'> & {
  colorVars: CSSProperties;
};

const RunTime = () => {
  const [hours, minutes, seconds] = useCalculateTimeValues(
    useRunningActivitySeconds(),
  );

  return (
    <span
      className="text-lg font-light tabular-nums leading-tight text-primary"
      suppressHydrationWarning
    >
      {`${hours}:${minutes}:${seconds}`}
    </span>
  );
};

// Shows the full name in a tooltip only when it doesn't fit: on hover, on
// keyboard focus, and on a tap, which Radix doesn't handle (it closes the
// tooltip on press). A press doesn't focus the name, or focus would open
// the tooltip and the tap would close it.
const ActivityName = ({ name }: { name: string }) => {
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>();
  const [open, setOpen] = useState(false);

  const handleTap = (event: MouseEvent) => {
    event.preventDefault();
    setOpen((open) => !open);
  };

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip open={open && isTruncated} onOpenChange={setOpen}>
        <TooltipTrigger asChild>
          <span
            ref={ref}
            className="truncate rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            tabIndex={isTruncated ? 0 : undefined}
            onPointerDown={(event) => event.preventDefault()}
            onMouseDown={(event) => event.preventDefault()}
            onClick={handleTap}
          >
            {name}
          </span>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          align="start"
          className="max-w-72 break-words"
          // A tap on the name is outside the tooltip; it must only toggle it
          onPointerDownOutside={(event) => {
            if (ref.current?.contains(event.target as Node)) {
              event.preventDefault();
            }
          }}
        >
          {name}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

// The running timer on pages other than the dashboard, which shows it itself
export const MiniTracker = ({
  activities,
  className,
}: {
  activities: MiniTrackerActivity[];
  className?: string;
}) => {
  const pathname = usePathname();
  const { activeId, stop } = useTimer();
  const activity = activities.find(({ id }) => id === activeId);

  if (!activity || pathname === PROTECTED_ROUTES.dashboard) return null;

  return (
    <section
      aria-label="Running timer"
      className={cn(
        'flex items-center gap-2.5 rounded-2xl border-1.5 border-accent p-2 pl-2.5 shadow-running',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <ActivityTile
          icon={activity.icon}
          colorVars={activity.colorVars}
          iconSize={22}
          className="h-10 w-10 rounded-xl"
        />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex items-center gap-1.5 text-[15px] font-bold leading-tight">
            <span className="h-[7px] w-[7px] flex-none animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
            <ActivityName name={activity.name} />
          </span>
          <RunTime />
        </span>
      </div>
      <Button
        size="icon"
        className="h-11 w-11 flex-none rounded-full"
        aria-label={`Stop ${activity.name}`}
        onClick={stop}
      >
        <Stop weight="fill" size={14} />
      </Button>
    </section>
  );
};
