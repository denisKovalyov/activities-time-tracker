'use client';

import { useLayoutEffect, useSyncExternalStore } from 'react';

import { calculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useRunningActivitySeconds, useTimer } from '@/ui/timer/timer-provider';
import type { TrackerActivity } from '@/ui/timer/tracker';

const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
};

const useIsTabHidden = () =>
  useSyncExternalStore(
    subscribeToVisibility,
    () => document.hidden,
    () => false,
  );

// Shows the running timer in the title of a background tab: "Work · 00:12:34".
export const TitleTimer = ({
  activities,
}: {
  activities: Pick<TrackerActivity, 'id' | 'name'>[];
}) => {
  const { activeId } = useTimer();
  const seconds = useRunningActivitySeconds();
  const isTabHidden = useIsTabHidden();
  const name = activities.find(({ id }) => id === activeId)?.name;
  const showTimer = isTabHidden && name !== undefined;
  const timerTitle = `${name} · ${calculateTimeValues(seconds).join(':')}`;

  // Layout effects: a hidden tab paints no frames, so passive effects would
  // wait for the next clock tick. Writing the title blocks nothing here.

  // Keeps the page's title while the timer is shown and puts it back after
  useLayoutEffect(() => {
    if (!showTimer) return;
    const pageTitle = document.title;
    return () => {
      document.title = pageTitle;
    };
  }, [showTimer]);

  useLayoutEffect(() => {
    if (showTimer) document.title = timerTitle;
  }, [showTimer, timerTitle]);

  return null;
};
