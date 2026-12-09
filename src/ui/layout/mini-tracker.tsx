'use client';

import { usePathname } from 'next/navigation';

import { Tracker, type TrackerActivity } from '@/ui/timer/tracker';
import { useTimer } from '@/ui/timer/timer-provider';
import { PROTECTED_ROUTES } from '@/lib/routes';

// The running timer on pages other than the dashboard, which shows it itself
export const MiniTracker = ({
  activities,
  className,
}: {
  activities: TrackerActivity[];
  className?: string;
}) => {
  const pathname = usePathname();
  const { activeId } = useTimer();
  const activity = activities.find(({ id }) => id === activeId);

  if (!activity || pathname === PROTECTED_ROUTES.dashboard) return null;

  return <Tracker activity={activity} size="compact" className={className} />;
};
