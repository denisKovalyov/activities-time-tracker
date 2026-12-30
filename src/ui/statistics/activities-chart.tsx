'use client';

import type { CSSProperties } from 'react';
import { ChartBarHorizontal } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { Skeleton } from '@/ui/common/skeleton';
import {
  StatisticsCard,
  StatisticsCardSkeleton,
} from '@/ui/statistics/statistics-card';
import { useRowMoves } from '@/ui/statistics/use-row-moves';
import { type ActivityBar, groupBars, sumValues } from '@/ui/statistics/utils';
import { useLiveSeconds } from '@/ui/timer/use-live-seconds';
import type { RunningTimer } from '@/lib/types';
import {
  type FormatOptions,
  formatDuration,
  roundDuration,
} from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

const OTHERS_COLOR = 'hsl(var(--muted-foreground))';

const LIST_CLASSES = cn(
  'grid grid-cols-[6rem_minmax(0,1fr)_auto] gap-x-2.5 gap-y-3.5 text-[13px]',
  'sm:grid-cols-[7.5rem_minmax(0,1fr)_auto] sm:gap-x-3 sm:gap-y-3 sm:text-sm',
);
const DOT_CLASSES =
  'h-[7px] w-[7px] flex-none rounded-full bg-[--bar-color] sm:h-2 sm:w-2';
const PULSE_CLASSES = 'animate-pulse motion-reduce:animate-none';
const ROW_CLASSES = 'col-span-3 grid grid-cols-subgrid items-center';
const TRACK_CLASSES = 'h-2.5 overflow-hidden rounded-full bg-raised sm:h-3';
// [transition-duration] instead of duration-300 is used on purpose: with
// tailwindcss-animate, duration-300 would also set animation-duration to 0.3s
const BAR_CLASSES = cn(
  'block h-full rounded-full bg-[--bar-color]',
  'animate-bar-grow-x transition-[width] ease-out [transition-duration:300ms]',
  'motion-reduce:animate-none motion-reduce:transition-none',
);

const Row = ({
  id,
  name,
  color,
  value,
  maxBarValue,
  formatOptions,
  isRunning = false,
}: {
  id: string;
  name: string;
  color: string;
  value: number;
  maxBarValue: number;
  formatOptions: FormatOptions;
  isRunning?: boolean;
}) => (
  <li
    data-row={id}
    className={ROW_CLASSES}
    style={{ '--bar-color': color } as CSSProperties}
  >
    <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
      <span className={cn(DOT_CLASSES, isRunning && PULSE_CLASSES)} />
      <ActivityName name={name} />
      {/* Screen readers only */}
      {isRunning && <span className="sr-only">(running)</span>}
    </span>
    <span className={TRACK_CLASSES}>
      <span
        className={BAR_CLASSES}
        style={{
          // Rounded like the label, so equal labels get equal bars
          width: maxBarValue
            ? `${(roundDuration(value, formatOptions) / maxBarValue) * 100}%`
            : 0,
          minWidth: value > 0 ? 2 : 0,
        }}
      />
    </span>
    <span
      className={cn(
        'text-right tabular-nums',
        isRunning ? 'text-primary' : 'text-muted-foreground',
      )}
    >
      {formatDuration(value, formatOptions)}
    </span>
  </li>
);

// Time per activity; the running activity's bar grows live
export const ActivitiesChart = ({
  title,
  dates,
  emptyText,
  items,
  timer,
  totalsCountedAt,
  withSeconds = false,
}: {
  title: string;
  dates: string;
  emptyText: string;
  items: ActivityBar[];
  withSeconds?: boolean;
  timer: RunningTimer | null;
  // When the tracked values were calculated; live time is added on top
  totalsCountedAt: number;
}) => {
  const liveSeconds = useLiveSeconds(timer, totalsCountedAt);
  const listRef = useRowMoves<HTMLUListElement>();
  const runningId = timer?.activityId || null;
  const { bars, others } = groupBars(
    items.map((item) =>
      item.id === runningId
        ? { ...item, value: item.value + liveSeconds }
        : item,
    ),
    runningId,
  );
  const total = sumValues(bars) + (others?.value || 0);
  const formatOptions = { withSeconds, compact: true };
  const maxBarValue = Math.max(
    0,
    ...[...bars, ...(others ? [others] : [])].map(({ value }) =>
      roundDuration(value, { withSeconds }),
    ),
  );

  return (
    <StatisticsCard
      title={title}
      dates={dates}
      total={total}
      emptyText={emptyText}
      emptyIcon={ChartBarHorizontal}
      withSeconds={withSeconds}
    >
      {bars.length > 0 ? (
        <ul ref={listRef} className={LIST_CLASSES}>
          {bars.map(({ id, name, color, value }) => (
            <Row
              key={id}
              id={id}
              name={name}
              color={color}
              value={value}
              maxBarValue={maxBarValue}
              formatOptions={formatOptions}
              isRunning={id === runningId}
            />
          ))}
          {others && (
            <Row
              id="others"
              name={`Others: ${others.names.join(', ')}`}
              color={OTHERS_COLOR}
              value={others.value}
              maxBarValue={maxBarValue}
              formatOptions={formatOptions}
            />
          )}
        </ul>
      ) : null}
    </StatisticsCard>
  );
};

const SKELETON_BARS = [
  'w-[80%]',
  'w-[65%]',
  'w-[50%]',
  'w-[40%]',
  'w-[25%]',
  'w-[15%]',
];

// Longer periods usually have more activities, so their cards get more rows
export const ActivitiesChartSkeleton = ({
  title,
  rows,
}: {
  title: string;
  rows: number;
}) => (
  <StatisticsCardSkeleton title={title}>
    <ul className={LIST_CLASSES}>
      {SKELETON_BARS.slice(0, rows).map((width) => (
        <li key={width} className={ROW_CLASSES}>
          <Skeleton className="h-3.5 w-20" />
          <span className={TRACK_CLASSES}>
            <Skeleton className={cn('h-full rounded-full', width)} />
          </span>
          <Skeleton className="h-3.5 w-12" />
        </li>
      ))}
    </ul>
  </StatisticsCardSkeleton>
);
