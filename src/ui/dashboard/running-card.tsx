'use client';

import { Play, Stop } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { LiveDot } from '@/ui/common/live-dot';
import { RunTime } from '@/ui/timer/run-time';
import { useLastStopped, useTimer } from '@/ui/timer/timer-provider';
import type { DashboardActivity } from '@/ui/dashboard/types';
import { formatTimeAgo } from '@/lib/utils/time-format';

const CARD = 'rounded-card bg-card p-4 md:px-7 md:py-6';
const TILE = 'hidden h-14 w-14 rounded-2xl md:flex';

const IdleCard = ({ activities }: { activities: DashboardActivity[] }) => {
  const { toggle } = useTimer();
  const { lastStopped, now } = useLastStopped();
  const last = activities.find(({ id }) => id === lastStopped?.activityId);

  return (
    <section aria-label="Timer" className={`${CARD} border`}>
      <div className="flex flex-wrap items-center gap-3 md:gap-5">
        {last && (
          <ActivityTile
            icon={last.icon}
            colorVars={last.colorVars}
            iconSize={32}
            className={`${TILE} opacity-85`}
          />
        )}
        <div className="flex min-w-[180px] flex-1 flex-col gap-1">
          <span className="text-sm font-bold text-muted-foreground">
            Nothing is running
          </span>
          <span className="break-words text-[17px] font-extrabold md:text-xl">
            {last && lastStopped
              ? `Last: ${last.name}, stopped ${formatTimeAgo(now - lastStopped.at)}`
              : 'Start an activity below to track its time.'}
          </span>
        </div>
        {last && (
          <Button
            variant="outline"
            size="lg"
            className="max-w-full"
            onClick={() => toggle(last.id)}
          >
            <Play weight="fill" size={14} className="flex-none" />
            <span className="truncate">Continue {last.name}</span>
          </Button>
        )}
      </div>
    </section>
  );
};

// Stays at the top on phones while the list scrolls
export const RunningCard = ({
  activities,
}: {
  activities: DashboardActivity[];
}) => {
  const { activeId, stop } = useTimer();
  const running = activities.find(({ id }) => id === activeId);

  if (!running) return <IdleCard activities={activities} />;

  return (
    <section
      aria-label="Running timer"
      className={`${CARD} z-10 border-1.5 border-accent shadow-running max-md:sticky max-md:top-1`}
    >
      <div className="flex items-center gap-3 md:gap-5">
        <ActivityTile
          icon={running.icon}
          colorVars={running.colorVars}
          iconSize={32}
          className={TILE}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-1">
          <span className="flex items-center gap-2 text-xs font-bold text-primary md:text-sm">
            <LiveDot />
            Running
          </span>
          <ActivityName
            name={running.name}
            className="block text-[17px] font-extrabold md:text-2xl"
          />
          <RunTime className="text-[34px] leading-tight md:hidden" />
        </div>
        <RunTime className="hidden text-[56px] leading-none md:block" />
        <Button
          size="icon"
          className="h-14 w-14 flex-none rounded-full md:h-16 md:w-16"
          aria-label={`Stop ${running.name}`}
          onClick={stop}
        >
          <Stop weight="fill" size={20} />
        </Button>
      </div>
    </section>
  );
};
