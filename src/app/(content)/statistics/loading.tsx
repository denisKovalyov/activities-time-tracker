'use client';

// A Client Component: the class constants come from Client Components
import type { ReactNode } from 'react';

import { LoadingPage, Skeleton } from '@/ui/common/skeleton';
import { PageTitle } from '@/ui/layout/page-title';
import {
  ACTIVITIES_CHART_CLASSES,
  ACTIVITIES_CHART_ROW_CLASSES,
  ACTIVITIES_CHART_TRACK_CLASSES,
} from '@/ui/statistics/activities-chart';
import {
  DAYS_CHART_BAR_CLASSES,
  DAYS_CHART_CLASSES,
  DAYS_CHART_COLUMN_CLASSES,
} from '@/ui/statistics/days-chart';
import {
  RunningTimerNote,
  STATISTICS_CARD_CLASSES,
  STATISTICS_GRID_CLASSES,
  STATISTICS_HEADER_CLASSES,
  STATISTICS_TITLE_CLASSES,
} from '@/ui/statistics/statistics-card';
import { useTimer } from '@/ui/timer/timer-provider';
import { cn } from '@/lib/utils/common';

const ACTIVITY_BARS = [
  'w-[80%]',
  'w-[65%]',
  'w-[50%]',
  'w-[40%]',
  'w-[25%]',
  'w-[15%]',
];
const DAY_BARS = [
  'h-[45%]',
  'h-[70%]',
  'h-[35%]',
  'h-[78%]',
  'h-[55%]',
  'h-[25%]',
  'h-[60%]',
];

const CardSkeleton = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className={STATISTICS_CARD_CLASSES}>
    {/* Centred, unlike the real header: a skeleton has no text, so baseline
        alignment would push it up and make the header taller */}
    <div className={cn(STATISTICS_HEADER_CLASSES, 'items-center')}>
      <h2 className="text-base sm:text-lg">{title}</h2>
      <Skeleton className="my-1 ml-auto h-5 w-20 sm:h-6" />
      <Skeleton className="my-0.5 h-4 w-28" />
      <span className="text-right text-sm text-muted-foreground">Total</span>
    </div>
    {children}
  </section>
);

// Longer periods usually have more activities, so their cards get more rows
const ActivitiesChartSkeleton = ({
  title,
  rows,
}: {
  title: string;
  rows: number;
}) => (
  <CardSkeleton title={title}>
    <ul className={ACTIVITIES_CHART_CLASSES}>
      {ACTIVITY_BARS.slice(0, rows).map((width) => (
        <li key={width} className={ACTIVITIES_CHART_ROW_CLASSES}>
          <Skeleton className="h-3.5 w-20" />
          <span className={ACTIVITIES_CHART_TRACK_CLASSES}>
            <Skeleton className={cn('h-full rounded-full', width)} />
          </span>
          <Skeleton className="h-3.5 w-12" />
        </li>
      ))}
    </ul>
  </CardSkeleton>
);

export default function Loading() {
  const { activeId } = useTimer();

  return (
    <LoadingPage>
      <div className={STATISTICS_TITLE_CLASSES}>
        <PageTitle className="md:mb-0">Statistics</PageTitle>
        {activeId && <RunningTimerNote />}
      </div>
      <div className={STATISTICS_GRID_CLASSES}>
        <ActivitiesChartSkeleton title="Today" rows={4} />
        <CardSkeleton title="Last 7 days">
          <ol className={DAYS_CHART_CLASSES}>
            {DAY_BARS.map((height) => (
              <li key={height} className={DAYS_CHART_COLUMN_CLASSES}>
                <Skeleton className={cn(DAYS_CHART_BAR_CLASSES, height)} />
                <Skeleton className="h-3 w-6 sm:h-3.5" />
              </li>
            ))}
          </ol>
        </CardSkeleton>
        <ActivitiesChartSkeleton title="This week" rows={6} />
        <ActivitiesChartSkeleton title="This month" rows={6} />
      </div>
    </LoadingPage>
  );
}
