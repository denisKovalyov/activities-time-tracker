import { useSyncExternalStore } from 'react';

// One clock for everything that shows live time. It ticks only while someone
// is subscribed, i.e., while a timer is running. It ticks several times a
// second, so a shown second changes at most TICK_MS late.
const TICK_MS = 250;
let now = 0;
let intervalId: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  // The first subscriber starts the one interval shared by all of them
  if (listeners.size === 1) {
    now = Date.now();
    intervalId = setInterval(() => {
      now = Date.now();
      listeners.forEach((notify) => notify());
    }, TICK_MS);
  }

  return () => {
    listeners.delete(listener);
    if (!listeners.size) clearInterval(intervalId);
  };
};

const subscribeNothing = () => () => {};

// Current time in ms, updated every TICK_MS while `enabled`; 0 otherwise and
// on the server
export const useNow = (enabled: boolean) =>
  useSyncExternalStore(
    enabled ? subscribe : subscribeNothing, // Subscribe if timer is running
    () => (enabled ? now : 0), // The current value in the browser
    () => 0, // No clock (setInterval) on the server and during hydration
  );
