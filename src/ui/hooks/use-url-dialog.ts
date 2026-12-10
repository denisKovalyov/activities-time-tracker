import { useState } from 'react';

import { useNavigation } from '@/ui/hooks/use-navigation';

// A dialog opened by a URL param (`param` is its value, null without it).
// `close` hides it instantly, without waiting for the server to respond.
export const useUrlDialog = (param: string | null) => {
  const { router, pathname } = useNavigation();
  const [closedParam, setClosedParam] = useState<string | null>(null);

  // Once the URL has no param, the same dialog can be opened again
  if (!param && closedParam) setClosedParam(null);

  const close = () => {
    setClosedParam(param);
    router.push(pathname);
  };

  return { isOpen: param !== null && param !== closedParam, close };
};
