import { useSyncExternalStore } from 'react';

const subscribeNothing = () => () => {};

// False on the server and during hydration, true after it
export const useIsHydrated = () =>
  useSyncExternalStore(
    // The value never changes, so there is nothing to subscribe to
    subscribeNothing,
    // Value in the browser after hydration and on client-side navigation
    () => true,
    // Value on the server and during hydration
    () => false,
  );
