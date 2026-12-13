'use client';

import { type ReactNode, createContext, useContext } from 'react';

type PagesData = { dashboardHasData: boolean; statisticsHasData: boolean };

const PagesDataContext = createContext<PagesData>({
  dashboardHasData: true,
  statisticsHasData: true,
});

// Whether the dashboard and statistics have data, to show the right loading
// state
export const PagesDataProvider = ({
  children,
  ...value
}: PagesData & { children: ReactNode }) => (
  <PagesDataContext.Provider value={value}>
    {children}
  </PagesDataContext.Provider>
);

export const usePagesData = () => useContext(PagesDataContext);
