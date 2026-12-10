import { useState } from 'react';

import { useNavigation } from '@/ui/hooks/use-navigation';

// For a dialog opened by a URL param: `param` is the param's value, or null
// without it. `close` hides the dialog at once; the navigation that removes
// the param waits for the server.
export const useUrlDialog = (param: string | null) => {
  const { router, pathname } = useNavigation();
  const [closedParam, setClosedParam] = useState<string | null>(null);

  // Once the URL has no param, the same dialog can be opened again
  if (!param && closedParam) setClosedParam(null);

  const close = () => {
    setClosedParam(param);
    router.push(pathname);
  };

  const isOpen = param !== null && param !== closedParam;

  return { open: isOpen, close };
};
