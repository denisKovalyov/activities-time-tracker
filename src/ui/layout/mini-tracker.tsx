'use client';

import type { CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { Stop } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { LiveDot } from '@/ui/common/live-dot';
import { RunTime } from '@/ui/timer/run-time';
import { useTimer } from '@/ui/timer/timer-provider';
import { PROTECTED_ROUTES } from '@/lib/routes';
import type { Activity } from '@/lib/types';
import { cn } from '@/lib/utils/common';

export type MiniTrackerActivity = Pick<Activity, 'id' | 'name' | 'icon'> & {
  colorVars: CSSProperties;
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
            <LiveDot />
            <ActivityName name={activity.name} />
          </span>
          <RunTime className="text-lg leading-tight" />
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
