import { useState } from 'react';

import { useNavigation } from '@/ui/hooks/use-navigation';

// A dialog opened by a URL param (`key` is its value). It closes at once,
// before the navigation that removes the param, which waits for the server.
export const useUrlDialog = (key: string | null) => {
  const { router, pathname } = useNavigation();
  const [closed, setClosed] = useState<string | null>(null);

  if (!key && closed) setClosed(null);

  const close = () => {
    setClosed(key);
    router.push(pathname);
  };

  return { open: Boolean(key) && closed !== key, close };
};
