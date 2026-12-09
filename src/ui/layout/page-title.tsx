import type { ReactNode } from 'react';

// Visible from the `md` breakpoint; on mobile devices the header shows the
// page name
export const PageTitle = ({ children }: { children: ReactNode }) => (
  <h1 className="sr-only md:not-sr-only md:mb-7 md:text-[34px] md:leading-tight">
    {children}
  </h1>
);
