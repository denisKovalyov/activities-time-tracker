'use client';

import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useRunningActivitySeconds } from '@/ui/timer/timer-provider';
import { cn } from '@/lib/utils/common';

// Length of the current run, live
export const RunTime = ({ className }: { className?: string }) => {
  const [hours, minutes, seconds] = useCalculateTimeValues(
    useRunningActivitySeconds(),
  );

  return (
    <span
      className={cn('font-light tabular-nums text-primary', className)}
      suppressHydrationWarning
    >
      {`${hours}:${minutes}:${seconds}`}
    </span>
  );
};
