'use client';

import { useState } from 'react';

import { useNow } from '@/ui/timer/use-now';
import { calculateTimeValues } from '@/ui/hooks/use-calculate-time-values';

// A made-up running timer for the landing: starts at `startSeconds` and ticks
export const DemoClock = ({
  startSeconds,
  showHours = true,
}: {
  startSeconds: number;
  showHours?: boolean;
}) => {
  const now = useNow(true);
  const [mountedAt] = useState(() => Date.now());
  const elapsed = now ? Math.max(0, (now - mountedAt) / 1000) : 0;
  const [hours, minutes, seconds] = calculateTimeValues(startSeconds + elapsed);

  return (
    <span className="tabular-nums">
      {showHours ? `${hours}:${minutes}:${seconds}` : `${minutes}:${seconds}`}
    </span>
  );
};
