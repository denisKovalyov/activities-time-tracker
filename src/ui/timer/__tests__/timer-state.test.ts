import { describe, expect, it } from 'vitest';

import {
  getActivitySeconds,
  getUncountedRunSeconds,
  getRunSeconds,
  getTotalSeconds,
  timerReducer,
  type TimerState,
} from '../timer-state';

const SECOND = 1000;

// Data loaded at 100s, timer "a" running since 40s, totals counted up to 100s
const running: TimerState = {
  activeId: 'a',
  currentRunStartedAt: 40 * SECOND,
  totals: { a: 300, b: 50 },
  totalsCountedAt: 100 * SECOND,
  lastStopped: { activityId: 'b', at: 30 * SECOND },
};

const stopped: TimerState = {
  activeId: null,
  currentRunStartedAt: null,
  totals: { a: 300, b: 50 },
  totalsCountedAt: 100 * SECOND,
  lastStopped: { activityId: 'b', at: 30 * SECOND },
};

describe('getUncountedRunSeconds', () => {
  it('counts from totalsCountedAt when the run started earlier', () => {
    expect(
      getUncountedRunSeconds(running, 130 * SECOND, running.totalsCountedAt),
    ).toBe(30);
  });

  it('counts from the start of the run when it started later', () => {
    const state = { ...running, currentRunStartedAt: 120 * SECOND };
    expect(
      getUncountedRunSeconds(state, 130 * SECOND, state.totalsCountedAt),
    ).toBe(10);
  });

  it('is 0 without a running timer and never negative', () => {
    expect(
      getUncountedRunSeconds(stopped, 130 * SECOND, stopped.totalsCountedAt),
    ).toBe(0);
    expect(getUncountedRunSeconds(running, 0, running.totalsCountedAt)).toBe(0);
  });
});

describe('getRunSeconds', () => {
  it('counts from the start of the run, not from totalsCountedAt', () => {
    expect(getRunSeconds(running, 130 * SECOND)).toBe(90);
  });

  it('is 0 without a running timer and never negative', () => {
    expect(getRunSeconds(stopped, 130 * SECOND)).toBe(0);
    expect(getRunSeconds(running, 0)).toBe(0);
  });
});

describe('getActivitySeconds / getTotalSeconds', () => {
  it('adds live time only to the running activity', () => {
    expect(getActivitySeconds(running, 'a', 130 * SECOND)).toBe(330);
    expect(getActivitySeconds(running, 'b', 130 * SECOND)).toBe(50);
    expect(getActivitySeconds(running, 'c', 130 * SECOND)).toBe(0);
    expect(getTotalSeconds(running, 130 * SECOND)).toBe(380);
  });

  it('keeps fractions of a second, so they add up', () => {
    const state = { ...running, totals: { a: 0.6 } };
    expect(getActivitySeconds(state, 'a', 100.6 * SECOND)).toBeCloseTo(1.2);
    expect(getTotalSeconds(state, 100.6 * SECOND)).toBeCloseTo(1.2);
  });
});

describe('timerReducer', () => {
  it('keeps the time of the stopped activity', () => {
    const state = timerReducer(running, {
      type: 'stop',
      atTimestamp: 130 * SECOND,
    });

    expect(state.activeId).toBeNull();
    expect(getActivitySeconds(state, 'a', 500 * SECOND)).toBe(330);
  });

  it('switches to another activity', () => {
    const state = timerReducer(running, {
      type: 'start',
      activityId: 'b',
      atTimestamp: 130 * SECOND,
    });

    expect(getActivitySeconds(state, 'a', 140 * SECOND)).toBe(330);
    expect(getActivitySeconds(state, 'b', 140 * SECOND)).toBe(60);
  });

  it('remembers the stopped run, also when switching', () => {
    expect(
      timerReducer(running, { type: 'stop', atTimestamp: 130 * SECOND })
        .lastStopped,
    ).toEqual({ activityId: 'a', at: 130 * SECOND });
    expect(
      timerReducer(running, {
        type: 'start',
        activityId: 'b',
        atTimestamp: 130 * SECOND,
      }).lastStopped,
    ).toEqual({ activityId: 'a', at: 130 * SECOND });
  });

  it('keeps the last stopped run when starting from idle', () => {
    expect(
      timerReducer(stopped, {
        type: 'start',
        activityId: 'a',
        atTimestamp: 130 * SECOND,
      }).lastStopped,
    ).toBe(stopped.lastStopped);
  });

  it('ignores starting the running activity again', () => {
    expect(
      timerReducer(running, { type: 'start', activityId: 'a', atTimestamp: 0 }),
    ).toBe(running);
  });
});
