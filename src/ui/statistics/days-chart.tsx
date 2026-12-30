'use client';

import { ChartBar } from '@phosphor-icons/react';

import { Skeleton } from '@/ui/common/skeleton';
import {
  StatisticsCard,
  StatisticsCardSkeleton,
} from '@/ui/statistics/statistics-card';
import { sumValues } from '@/ui/statistics/utils';
import { useLiveSeconds } from '@/ui/timer/use-live-seconds';
import type { DayTotal, RunningTimer } from '@/lib/types';
import { type Day, formatDayOfWeek, formatDayRange } from '@/lib/utils/day';
import { formatDuration, roundDuration } from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

// Room above the tallest bar for its label
const MAX_BAR_HEIGHT = 78;

const CHART_CLASSES = 'flex h-[120px] items-end gap-2 sm:h-[200px] sm:gap-3.5';
const COLUMN_CLASSES = cn(
  'flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5',
  'sm:gap-2',
);
const VALUE_CLASSES = cn(
  'hidden whitespace-nowrap text-xs tabular-nums text-muted-foreground',
  'sm:block',
);
const BAR_CLASSES = cn(
  'w-full rounded-b-sm rounded-t-md',
  'sm:rounded-b-[3px] sm:rounded-t-lg',
);
// [transition-duration] instead of duration-300 is used on purpose: with
// tailwindcss-animate, duration-300 would also set animation-duration to 0.3s
const BAR_MOTION_CLASSES = cn(
  'animate-bar-grow-y transition-[height] ease-out [transition-duration:300ms]',
  'motion-reduce:animate-none motion-reduce:transition-none',
);

// One column per day, the oldest first; today's grows live
export const DaysChart = ({
  days,
  today,
  timer,
  totalsCountedAt,
}: {
  days: DayTotal[];
  today: Day;
  timer: RunningTimer | null;
  // When the tracked values were calculated; live time is added on top
  totalsCountedAt: number;
}) => {
  const liveSeconds = useLiveSeconds(timer, totalsCountedAt);
  const bars = days.map(({ day, seconds }) => {
    const value = day === today ? seconds + liveSeconds : seconds;
    // As the labels show, so equal labels get equal bars; today keeps its
    // exact time while a timer runs, to grow every second
    const size = day === today && timer ? value : roundDuration(value);
    return { day, value, size };
  });
  const total = sumValues(bars);
  const maxSize = Math.max(...bars.map(({ size }) => size));

  return (
    <StatisticsCard
      title="Last 7 days"
      dates={formatDayRange(days[0]?.day || today, today)}
      total={total}
      emptyText="No time tracked in the last 7 days."
      emptyIcon={ChartBar}
    >
      {total > 0 || timer ? (
        // Ordered list is used for semantics only: the days render in time order
        <ol className={CHART_CLASSES}>
          {bars.map(({ day, value, size }) => {
            const isToday = day === today;
            return (
              <li key={day} className={COLUMN_CLASSES}>
                {/* Screen readers only */}
                <span className="sr-only">
                  {isToday ? 'Today' : formatDayOfWeek(day)}:{' '}
                  {formatDuration(value)}
                </span>
                <span aria-hidden className={VALUE_CLASSES}>
                  {formatDuration(value, { short: true })}
                </span>
                <span
                  className={cn(
                    BAR_CLASSES,
                    BAR_MOTION_CLASSES,
                    isToday ? 'bg-accent' : 'bg-chart-bar',
                  )}
                  style={{
                    height: maxSize
                      ? `${(size / maxSize) * MAX_BAR_HEIGHT}%`
                      : 0,
                    minHeight: value > 0 ? 2 : 0,
                  }}
                />
                <span
                  aria-hidden
                  className={cn(
                    'text-[11px] sm:text-[13px]',
                    isToday
                      ? 'font-extrabold text-foreground'
                      : 'font-medium text-muted-foreground',
                  )}
                >
                  <span className="sm:hidden">
                    {formatDayOfWeek(day, 'narrow')}
                  </span>
                  <span className="hidden sm:inline">
                    {isToday ? 'Today' : formatDayOfWeek(day, 'short')}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      ) : null}
    </StatisticsCard>
  );
};

const SKELETON_BARS = [
  'h-[45%]',
  'h-[70%]',
  'h-[35%]',
  'h-[78%]',
  'h-[55%]',
  'h-[25%]',
  'h-[60%]',
];

export const DaysChartSkeleton = () => (
  <StatisticsCardSkeleton title="Last 7 days">
    <ol className={CHART_CLASSES}>
      {SKELETON_BARS.map((height) => (
        <li key={height} className={COLUMN_CLASSES}>
          <Skeleton className={cn(BAR_CLASSES, height)} />
          <Skeleton className="h-3 w-6 sm:h-3.5" />
        </li>
      ))}
    </ol>
  </StatisticsCardSkeleton>
);
