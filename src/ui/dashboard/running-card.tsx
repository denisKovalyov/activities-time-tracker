'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Play } from '@phosphor-icons/react';

import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { Tracker } from '@/ui/timer/tracker';
import { useLastStopped, useTimer } from '@/ui/timer/timer-provider';
import type { DashboardActivity } from '@/ui/dashboard/types';
import { formatTimeAgo } from '@/lib/utils/time-format';

const IdleCard = ({ activities }: { activities: DashboardActivity[] }) => {
  const { toggle } = useTimer();
  const { lastStopped, now } = useLastStopped();
  const last = activities.find(({ id }) => id === lastStopped?.activityId);

  return (
    <section
      aria-label="Timer"
      className="rounded-card border bg-card p-4 md:px-7 md:py-6"
    >
      <div className="flex flex-wrap items-center gap-3 md:gap-5">
        {last && (
          <ActivityTile
            icon={last.icon}
            colorVars={last.colorVars}
            iconSize={28}
            className="h-12 w-12 rounded-[14px] opacity-85 md:h-14 md:w-14 md:rounded-2xl"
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
          <Button variant="outline" size="lg" onClick={() => toggle(last.id)}>
            <Play weight="fill" size={14} />
            Continue
          </Button>
        )}
      </div>
    </section>
  );
};

const UNKNOWN_ACTIVITY = { name: 'Running timer', icon: '', colorVars: {} };

// Stays at the top on phones while the list scrolls
export const RunningCard = ({
  activities,
}: {
  activities: DashboardActivity[];
}) => {
  const { activeId } = useTimer();
  const router = useRouter();
  const running = activities.find(({ id }) => id === activeId);
  // The layout reads the timer and the page reads activities separately, so
  // an activity just created and started elsewhere can be missing here
  const missing = activeId !== null && !running;

  useEffect(() => {
    if (missing) router.refresh();
  }, [missing, router]);

  if (activeId === null) {
    return activities.length ? <IdleCard activities={activities} /> : null;
  }

  // Until the refresh brings the activity, the timer can still be stopped
  return (
    <Tracker
      activity={running ?? { ...UNKNOWN_ACTIVITY, id: activeId }}
      size="large"
      className="z-10 bg-card max-md:sticky max-md:top-1"
    />
  );
};
