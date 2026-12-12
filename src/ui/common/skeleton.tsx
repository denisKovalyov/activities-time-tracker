import type { ReactNode } from 'react';

import { cn } from '@/lib/utils/common';

// Fades in after a moment, so a page that loads fast shows no skeleton
const LOADING_CLASSES = cn(
  'delay-200 duration-300 animate-in fade-in-0 fill-mode-both',
  'motion-reduce:animate-none',
);

export const Skeleton = ({ className }: { className?: string }) => (
  <div
    aria-hidden="true"
    className={cn(
      'animate-pulse rounded-md bg-secondary motion-reduce:animate-none',
      className,
    )}
  />
);

// Wraps a page skeleton shown while the page loads
export const LoadingPage = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <>
    {/* Screen readers announce that the page is loading; outside the busy
        block, as they may wait for it to finish before reading it */}
    <span role="status" className="sr-only">
      Loading
    </span>
    <div aria-busy="true" className={cn(LOADING_CLASSES, className)}>
      {children}
    </div>
  </>
);
