'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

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
// A visible tab shows the timer on the page and keeps the page's title.
export const TitleTimer = ({
  activities,
}: {
  activities: Pick<TrackerActivity, 'id' | 'name'>[];
}) => {
  const { activeId } = useTimer();
  const seconds = useRunningActivitySeconds();
  const hidden = useIsTabHidden();
  const name = activities.find(({ id }) => id === activeId)?.name;
  const title =
    hidden && name
      ? `${name} · ${calculateTimeValues(seconds).join(':')}`
      : null;

  // The page's own title, restored when the tab is shown or the timer stops.
  // Next may set it again on a server render, so a title we didn't write is
  // the page's one.
  const pageTitle = useRef<string | null>(null);
  const written = useRef<string | null>(null);

  useEffect(() => {
    if (title) {
      if (document.title !== written.current) {
        pageTitle.current = document.title;
      }
      document.title = title;
      written.current = title;
    } else if (written.current !== null) {
      if (pageTitle.current !== null) document.title = pageTitle.current;
      written.current = null;
    }
  }, [title]);

  useEffect(
    () => () => {
      if (written.current !== null && pageTitle.current !== null) {
        document.title = pageTitle.current;
      }
    },
    [],
  );

  return null;
};
