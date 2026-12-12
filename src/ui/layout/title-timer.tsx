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

// Long names are cut, so the time still fits a narrow tab
const MAX_NAME_LENGTH = 10;

const shorten = (name: string) => {
  const chars = Array.from(name);
  if (chars.length <= MAX_NAME_LENGTH) return name;
  return `${chars.slice(0, MAX_NAME_LENGTH).join('').trimEnd()}…`;
};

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
  const time = calculateTimeValues(seconds).join(':');
  const timerTitle = `${shorten(name || '')} · ${time}`;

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

  // A refresh started before the tab was hidden may finish after it, and Next
  // then sets the page's title again: take the timer back at once
  useLayoutEffect(() => {
    if (!showTimer) return;
    const write = () => {
      if (document.title !== timerTitle) document.title = timerTitle;
    };
    write();
    const observer = new MutationObserver(write);
    observer.observe(document.head, {
      subtree: true,
      childList: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, [showTimer, timerTitle]);

  return null;
};
