import { useSyncExternalStore } from 'react';

const subscribeNothing = () => () => {};

// False on the server and during hydration, true after it
export const useIsHydrated = () =>
  useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
