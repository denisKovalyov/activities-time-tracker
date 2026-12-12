'use client';

import { useEffect, useSyncExternalStore } from 'react';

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
  const hidden = useIsTabHidden();
  const name = activities.find(({ id }) => id === activeId)?.name;
  const showTimer = hidden && name !== undefined;
  const title = `${name} · ${calculateTimeValues(seconds).join(':')}`;

  // Keeps the page's title while the timer is shown and puts it back after
  useEffect(() => {
    if (!showTimer) return;
    const pageTitle = document.title;
    return () => {
      document.title = pageTitle;
    };
  }, [showTimer]);

  useEffect(() => {
    if (showTimer) document.title = title;
  }, [showTimer, title]);

  return null;
};
