'use client';

import { type ReactNode, createContext, useContext } from 'react';

type EmptyPages = { dashboard: boolean; statistics: boolean };

const EmptyPagesContext = createContext<EmptyPages>({
  dashboard: false,
  statistics: false,
});

// Which pages will show their empty state, so their loading pages can show it
// right away instead of a skeleton of the full page
export const EmptyPagesProvider = ({
  children,
  ...value
}: EmptyPages & { children: ReactNode }) => (
  <EmptyPagesContext.Provider value={value}>
    {children}
  </EmptyPagesContext.Provider>
);

export const useEmptyPages = () => useContext(EmptyPagesContext);
