import type { ReactNode } from 'react';

import { cn } from '@/lib/utils/common';

// Visible from the `md` breakpoint; on mobile devices the header shows the
// page name
export const PageTitle = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <h1
    className={cn(
      'sr-only md:not-sr-only md:mb-7 md:text-[34px] md:leading-tight',
      className,
    )}
  >
    {children}
  </h1>
);
