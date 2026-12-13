import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { IdleTracker, Tracker } from '@/ui/timer/tracker';
import { useLastStopped, useTimer } from '@/ui/timer/timer-provider';
import type { ActivityView } from '@/ui/types';
import { formatTimeAgo } from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

const UNKNOWN_ACTIVITY = { name: 'Running timer', icon: '', colorVars: {} };

// Stays at the top on mobile devices while the list scrolls
export const DashboardTracker = ({
  activities,
  sticky = true,
}: {
  activities: ActivityView[];
  // On mobile devices; off in the reorder mode, where the toolbar sticks
  sticky?: boolean;
}) => {
  const { activeId, toggle } = useTimer();
  const { lastStopped, now } = useLastStopped();
  const router = useRouter();
  const running = activities.find(({ id }) => id === activeId);
  // The layout reads the timer and the page reads activities separately, so
  // an activity just created and started elsewhere (another tab, browser or
  // device) can be missing here
  const missing = activeId !== null && !running;

  useEffect(() => {
    if (missing) router.refresh();
  }, [missing, router]);

  if (activeId === null) {
    if (!activities.length) return null;
    const last = activities.find(({ id }) => id === lastStopped?.activityId);

    return (
      <IdleTracker
        activity={last}
        stoppedAgo={lastStopped ? formatTimeAgo(now - lastStopped.at) : ''}
        onContinue={() => last && toggle(last.id)}
      />
    );
  }

  // Until the refresh brings the activity, the timer can still be stopped
  return (
    <Tracker
      activity={running || { ...UNKNOWN_ACTIVITY, id: activeId }}
      size="large"
      className={cn('z-10 bg-card', sticky && 'max-md:sticky max-md:top-1')}
    />
  );
};
