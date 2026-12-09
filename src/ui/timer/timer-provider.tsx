'use client';

import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useOptimistic,
  useState,
  useTransition,
} from 'react';
import { useRouter } from 'next/navigation';

import { startTimer, stopTimer } from '@/lib/actions/timer';
import type { ActionResult } from '@/lib/actions/utils/result';
import { DEFAULT_ERROR_MESSAGE } from '@/lib/actions/constants';
import type { RunningTimer, StoppedTimer, TimeTotals } from '@/lib/types';
import { toast } from '@/ui/hooks/use-toast';
import { useNow } from '@/ui/timer/use-now';
import {
  type TimerAction,
  type TimerState,
  getActivitySeconds,
  getRunSeconds,
  getTotalSeconds,
  timerReducer,
} from '@/ui/timer/timer-state';

type TimerContextValue = {
  state: TimerState;
  start: (activityId: string) => void;
  stop: () => void;
};

const TimerContext = createContext<TimerContextValue | null>(null);

const showError = (title: string) => toast({ title, variant: 'destructive' });

// `timer`, `lastStopped` and `totals` come from the server. A click updates the state
// optimistically until the completion of the action and re-rendering with fresh data.
export const TimerProvider = ({
  timer,
  lastStopped,
  totals,
  totalsCountedAt,
  children,
}: {
  timer: RunningTimer | null;
  lastStopped: StoppedTimer | null;
  totals: TimeTotals;
  totalsCountedAt: number;
  children: ReactNode;
}) => {
  const serverState = useMemo<TimerState>(
    () => ({
      activeId: timer?.activityId ?? null,
      currentRunStartedAt: timer?.startedAt.getTime() ?? null,
      totals,
      totalsCountedAt,
      lastStopped: lastStopped && {
        activityId: lastStopped.activityId,
        at: lastStopped.stoppedAt.getTime(),
      },
    }),
    [timer, lastStopped, totals, totalsCountedAt],
  );
  const [state, updateOptimistically] = useOptimistic(
    serverState,
    timerReducer,
  );
  const [, startTransition] = useTransition();
  const router = useRouter();

  const run = useCallback(
    (action: TimerAction, request: () => Promise<ActionResult>) => {
      startTransition(async () => {
        updateOptimistically(action);

        try {
          const result = await request();
          if (!result.ok) showError(result.message);
        } catch {
          // E.g., a network error: it's unknown whether the change was saved.
          if (navigator.onLine) router.refresh();
          showError(DEFAULT_ERROR_MESSAGE);
        }
      });
    },
    [updateOptimistically, router],
  );

  const start = useCallback(
    (activityId: string) => {
      const atTimestamp = Date.now();
      run({ type: 'start', activityId, atTimestamp }, () =>
        startTimer(activityId, atTimestamp),
      );
    },
    [run],
  );

  const stop = useCallback(() => {
    const atTimestamp = Date.now();
    run({ type: 'stop', atTimestamp }, () => stopTimer(atTimestamp));
  }, [run]);

  const value = useMemo(() => ({ state, start, stop }), [state, start, stop]);

  return (
    <TimerContext.Provider value={value}>{children}</TimerContext.Provider>
  );
};

const useTimerContext = () => {
  const context = useContext(TimerContext);
  if (!context) throw new Error('Timer hooks must be used in TimerProvider');
  return context;
};

// Doesn't re-render every second, unlike the hooks with live time below
export const useTimer = () => {
  const { state, start, stop } = useTimerContext();
  const { activeId } = state;

  const toggle = useCallback(
    (activityId: string) =>
      activityId === activeId ? stop() : start(activityId),
    [activeId, start, stop],
  );

  return { activeId, stop, toggle };
};

// Seconds spent on the activity today
export const useActivitySeconds = (activityId: string) => {
  const { state } = useTimerContext();
  const now = useNow(state.activeId === activityId);
  return getActivitySeconds(state, activityId, now);
};

// Seconds spent on all activities today
export const useTotalSeconds = () => {
  const { state } = useTimerContext();
  const now = useNow(state.activeId !== null);
  return getTotalSeconds(state, now);
};

// "N min ago" needs no fast clock: updating twice a minute is enough
const AGO_CLOCK_MS = 30 * 1000;

// The last stopped run (only while nothing runs) and the current time to
// show how long ago it stopped. The time starts as `totalsCountedAt`, so the
// server and the first render in the browser show the same text.
export const useLastStopped = () => {
  const { state } = useTimerContext();
  const idle = state.activeId === null;
  const [now, setNow] = useState(state.totalsCountedAt);

  useEffect(() => {
    if (!idle) return;
    const update = () => setNow(Date.now());
    const timeoutId = setTimeout(update);
    const intervalId = setInterval(update, AGO_CLOCK_MS);
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [idle]);

  return { lastStopped: idle ? state.lastStopped : null, now };
};

// Length of the current run in seconds
export const useRunningActivitySeconds = () => {
  const { state } = useTimerContext();
  // Before the clock starts (server, hydration), the best known time is when
  // the totals were counted
  const now = useNow(state.activeId !== null) || state.totalsCountedAt;
  return getRunSeconds(state, now);
};
