'use client';

import { type ReactNode, createContext, useContext, useMemo } from 'react';

type HasData = { dashboard: boolean; statistics: boolean };

const HasDataContext = createContext<HasData>({
  dashboard: true,
  statistics: true,
});

// Whether the dashboard and statistics have data, to show the right loading
// state
export const HasDataProvider = ({
  dashboard,
  statistics,
  children,
}: HasData & { children: ReactNode }) => {
  const value = useMemo(
    () => ({ dashboard, statistics }),
    [dashboard, statistics],
  );

  return (
    <HasDataContext.Provider value={value}>{children}</HasDataContext.Provider>
  );
};

export const useHasData = () => useContext(HasDataContext);
