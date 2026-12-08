import type { TimeTotals } from '@/lib/types';

export type TimerState = {
  activeId: string | null;
  // Timestamp (ms) when the current run started
  currentRunStartedAt: number | null;
  // Seconds (with fractions) spent today per activity, counted up to
  // `totalsCountedAt` (ms)
  totals: TimeTotals;
  totalsCountedAt: number;
  // The latest stopped run: activity id and when it stopped (ms)
  lastStopped: { activityId: string; at: number } | null;
};

export type TimerAction =
  | { type: 'start'; activityId: string; atTimestamp: number }
  | { type: 'stop'; atTimestamp: number };

// Not rounded: the sum is rounded down once, when it's shown
const msToSeconds = (ms: number) => Math.max(0, ms / 1000);

// Seconds of the current run after `totalsCountedAt`
export const getUncountedRunSeconds = (
  {
    activeId,
    currentRunStartedAt,
  }: Pick<TimerState, 'activeId' | 'currentRunStartedAt'>,
  now: number,
  totalsCountedAt: number,
) =>
  activeId && currentRunStartedAt !== null
    ? msToSeconds(now - Math.max(totalsCountedAt, currentRunStartedAt))
    : 0;

// Seconds since the current run started
export const getRunSeconds = (
  { currentRunStartedAt }: TimerState,
  now: number,
) =>
  currentRunStartedAt === null ? 0 : msToSeconds(now - currentRunStartedAt);

export const getActivitySeconds = (
  state: TimerState,
  activityId: string,
  now: number,
) =>
  (state.totals[activityId] ?? 0) +
  (state.activeId === activityId
    ? getUncountedRunSeconds(state, now, state.totalsCountedAt)
    : 0);

export const getTotalSeconds = (state: TimerState, now: number) =>
  Object.values(state.totals).reduce((sum, seconds) => sum + seconds, 0) +
  getUncountedRunSeconds(state, now, state.totalsCountedAt);

// Optimistic update after a click. The current run is added to `totals`, so
// the stopped activity keeps its time until fresh data comes.
export const timerReducer = (
  state: TimerState,
  action: TimerAction,
): TimerState => {
  if (action.type === 'start' && action.activityId === state.activeId) {
    return state;
  }

  const uncounted = getUncountedRunSeconds(
    state,
    action.atTimestamp,
    state.totalsCountedAt,
  );
  let totals = state.totals;

  if (state.activeId && uncounted) {
    totals = {
      ...state.totals,
      [state.activeId]: (state.totals[state.activeId] ?? 0) + uncounted,
    };
  }

  const isStartAction = action.type === 'start';

  return {
    activeId: isStartAction ? action.activityId : null,
    currentRunStartedAt: isStartAction ? action.atTimestamp : null,
    totalsCountedAt: action.atTimestamp,
    totals,
    lastStopped: state.activeId
      ? { activityId: state.activeId, at: action.atTimestamp }
      : state.lastStopped,
  };
};
