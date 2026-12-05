import type { RunningTimer } from '@/lib/types';
import { getUncountedRunSeconds } from '@/ui/timer/timer-state';
import { useNow } from '@/ui/timer/use-now';

// For pages that load the timer separately, without TimerProvider
export const useLiveSeconds = (
  timer: RunningTimer | null,
  totalsCountedAt: number,
) => {
  const now = useNow(timer !== null);
  return getUncountedRunSeconds(
    {
      activeId: timer?.activityId ?? null,
      currentRunStartedAt: timer?.startedAt.getTime() ?? null,
    },
    now,
    totalsCountedAt,
  );
};
