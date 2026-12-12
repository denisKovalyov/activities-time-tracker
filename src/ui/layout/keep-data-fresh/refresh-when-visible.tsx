'use client';

import { useEffect } from 'react';

import { useRefresh } from '@/ui/layout/keep-data-fresh/use-refresh';

// Focus and visibilitychange often fire together
const MIN_REFRESH_INTERVAL = 1000;
const POLLING_INTERVAL = 60 * 1000;
// Switching tabs back and forth starts no refresh: one that finishes after
// the tab is hidden again would replace the timer in its title for a moment
const SETTLE_DELAY = 300;

// Shows changes made in other tabs or on other devices: refreshes when the tab
// is shown or focused, when the connection comes back, and every minute while
// the tab is visible.
export const RefreshWhenVisible = () => {
  const refresh = useRefresh();

  useEffect(() => {
    let lastRefresh = 0;
    let settleId: ReturnType<typeof setTimeout> | undefined;

    const refreshNow = () => {
      lastRefresh = Date.now();
      refresh();
    };
    const refreshThrottled = () => {
      if (Date.now() - lastRefresh > MIN_REFRESH_INTERVAL) refreshNow();
    };
    const refreshIfVisible = () => {
      if (document.visibilityState === 'visible') refreshThrottled();
    };
    const refreshWhenSettled = () => {
      clearTimeout(settleId);
      settleId = setTimeout(refreshIfVisible, SETTLE_DELAY);
    };

    const intervalId = setInterval(refreshIfVisible, POLLING_INTERVAL);
    document.addEventListener('visibilitychange', refreshWhenSettled);
    window.addEventListener('focus', refreshWhenSettled);
    // Not throttled: a refresh a moment earlier may have failed while offline
    window.addEventListener('online', refreshNow);

    return () => {
      clearInterval(intervalId);
      clearTimeout(settleId);
      document.removeEventListener('visibilitychange', refreshWhenSettled);
      window.removeEventListener('focus', refreshWhenSettled);
      window.removeEventListener('online', refreshNow);
    };
  }, [refresh]);

  return null;
};
