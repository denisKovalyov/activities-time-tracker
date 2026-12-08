'use client';

import type { CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { Stop } from '@phosphor-icons/react';

import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useRunningActivitySeconds, useTimer } from '@/ui/timer/timer-provider';
import { PROTECTED_ROUTES } from '@/lib/routes';
import type { Activity } from '@/lib/types';
import { cn } from '@/lib/utils/common';

export type MiniPlayerActivity = Pick<Activity, 'id' | 'name' | 'icon'> & {
  colorVars: CSSProperties;
};

const LiveDot = () => (
  <span className="h-[7px] w-[7px] flex-none animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
);

const RunTime = ({ className }: { className: string }) => {
  const [hours, minutes, seconds] = useCalculateTimeValues(
    useRunningActivitySeconds(),
  );

  return (
    <span
      className={cn('font-light tabular-nums text-primary', className)}
      suppressHydrationWarning
    >
      {`${hours}:${minutes}:${seconds}`}
    </span>
  );
};

const StopButton = ({
  name,
  onClick,
}: {
  name: string;
  onClick: () => void;
}) => (
  <Button
    size="icon"
    className="h-11 w-11 flex-none rounded-full"
    aria-label={`Stop ${name}`}
    onClick={onClick}
  >
    <Stop weight="fill" size={14} />
  </Button>
);

// The running activity, or nothing on the dashboard, which shows it already
const useRunningActivity = (activities: MiniPlayerActivity[]) => {
  const pathname = usePathname();
  const { activeId, stop } = useTimer();

  const activity = activities.find(({ id }) => id === activeId);
  const hidden = pathname === PROTECTED_ROUTES.dashboard;

  return { activity: hidden ? undefined : activity, stop };
};

export const SidebarMiniPlayer = ({
  activities,
}: {
  activities: MiniPlayerActivity[];
}) => {
  const { activity, stop } = useRunningActivity(activities);
  if (!activity) return null;

  return (
    <section
      aria-label="Running timer"
      className="flex flex-col gap-2.5 rounded-[14px] border-1.5 border-accent bg-background p-3.5 shadow-running"
    >
      <span className="flex items-center gap-1.5 text-xs font-bold text-primary">
        <LiveDot />
        Running
      </span>
      <div className="flex items-center gap-2.5">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[15px] font-extrabold">
            {activity.name}
          </span>
          <RunTime className="text-[22px] leading-tight" />
        </div>
        <StopButton name={activity.name} onClick={stop} />
      </div>
    </section>
  );
};

export const BarMiniPlayer = ({
  activities,
}: {
  activities: MiniPlayerActivity[];
}) => {
  const { activity, stop } = useRunningActivity(activities);
  if (!activity) return null;

  return (
    <section
      aria-label="Running timer"
      className="mx-2.5 mb-2 flex items-center gap-2.5 rounded-2xl border-1.5 border-accent bg-card p-2 pl-2.5 shadow-running"
    >
      <ActivityTile
        icon={activity.icon}
        colorVars={activity.colorVars}
        iconSize={22}
        className="h-10 w-10 rounded-xl"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-1.5 text-sm font-extrabold">
          <LiveDot />
          <span className="truncate">{activity.name}</span>
        </span>
        <RunTime className="text-lg leading-tight" />
      </div>
      <StopButton name={activity.name} onClick={stop} />
    </section>
  );
};
