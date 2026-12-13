'use client';

import { type ReactNode, createContext, useContext } from 'react';

type HasData = { dashboardHasData: boolean; statisticsHasData: boolean };

const HasDataContext = createContext<HasData>({
  dashboardHasData: true,
  statisticsHasData: true,
});

// Whether the dashboard and statistics have data, to show the right loading
// state
export const HasDataProvider = ({
  children,
  ...value
}: HasData & { children: ReactNode }) => (
  <HasDataContext.Provider value={value}>{children}</HasDataContext.Provider>
);

export const useHasData = () => useContext(HasDataContext);
