'use client';

// A Client Component: the class constants come from Client Components
import { LoadingPage, Skeleton } from '@/ui/common/skeleton';
import { DASHBOARD_CLASSES } from '@/ui/dashboard/dashboard';
import {
  DASHBOARD_HEADER_CLASSES,
  DASHBOARD_TITLE_CLASSES,
} from '@/ui/dashboard/dashboard-header';
import { ACTIVITIES_TOOLBAR_CLASSES } from '@/ui/dashboard/activities-toolbar';
import { ACTIVITIES_GRID_CLASSES } from '@/ui/dashboard/activities-list';
import {
  ACTIVITY_CARD_CLASSES,
  ACTIVITY_CARD_TILE_CLASSES,
  ACTIVITY_ROW_CLASSES,
  ACTIVITY_ROW_TILE_CLASSES,
} from '@/ui/dashboard/activities-list/activity-card';
import { LARGE_TRACKER } from '@/ui/timer/tracker';
import { cn } from '@/lib/utils/common';

const SKELETON_CARDS = 6;

const ActivityCardSkeleton = () => (
  <li>
    <div className={cn(ACTIVITY_ROW_CLASSES, 'border')}>
      <Skeleton className={ACTIVITY_ROW_TILE_CLASSES} />
      <Skeleton className="h-4 max-w-28 flex-1" />
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-10 w-10 rounded-full" />
    </div>
    <div className={cn(ACTIVITY_CARD_CLASSES, 'border')}>
      <div className="flex items-center gap-3">
        <Skeleton className={ACTIVITY_CARD_TILE_CLASSES} />
        <Skeleton className="h-[18px] w-28" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-11 w-11 rounded-full" />
      </div>
    </div>
  </li>
);

export default function Loading() {
  return (
    <LoadingPage className={DASHBOARD_CLASSES}>
      <div className={DASHBOARD_HEADER_CLASSES}>
        <div className="flex flex-col gap-1">
          <h1 className={DASHBOARD_TITLE_CLASSES}>Today</h1>
          <Skeleton className="my-1 h-[15px] w-44" />
        </div>
        <div className="ml-auto flex flex-col items-end gap-0.5">
          <span className="text-sm text-muted-foreground">Tracked today</span>
          <Skeleton className="my-1 h-6 w-28 md:h-7" />
        </div>
      </div>

      <section className={cn('flex items-center bg-card', LARGE_TRACKER.card)}>
        <Skeleton className={LARGE_TRACKER.tile} />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-6 w-40" />
        </div>
        <Skeleton className="hidden h-12 w-60 lg:block" />
        <Skeleton className={LARGE_TRACKER.button} />
      </section>

      <div className={ACTIVITIES_TOOLBAR_CLASSES}>
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-[17px] md:text-xl">Activities</h2>
          <span className="text-[13px] text-muted-foreground sm:hidden">
            Tap an activity to edit it
          </span>
        </div>
        <Skeleton className="hidden h-10 w-28 rounded-full sm:block" />
        <Skeleton className="h-10 w-20 rounded-full sm:w-36" />
      </div>

      <ul className={ACTIVITIES_GRID_CLASSES}>
        {Array.from({ length: SKELETON_CARDS }, (_, index) => (
          <ActivityCardSkeleton key={index} />
        ))}
      </ul>
    </LoadingPage>
  );
}
