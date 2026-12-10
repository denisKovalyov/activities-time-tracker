'use client';

import type { CSSProperties } from 'react';
import { ChartBarHorizontal } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { StatisticsCard } from '@/ui/statistics/statistics-card';
import { type ActivityBar, groupBars, sumValues } from '@/ui/statistics/utils';
import { useLiveSeconds } from '@/ui/timer/use-live-seconds';
import type { RunningTimer } from '@/lib/types';
import { formatDuration } from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

const OTHERS_COLOR = 'hsl(var(--muted-foreground))';

const Row = ({
  name,
  color,
  value,
  max,
  isRunning = false,
}: {
  name: string;
  color: string;
  value: number;
  max: number;
  isRunning?: boolean;
}) => (
  <li
    className="col-span-3 grid grid-cols-subgrid items-center"
    style={{ '--bar-color': color } as CSSProperties}
  >
    <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
      <span
        className={cn(
          'h-[7px] w-[7px] flex-none rounded-full bg-[--bar-color] sm:h-2 sm:w-2',
          isRunning && 'animate-pulse motion-reduce:animate-none',
        )}
      />
      <ActivityName name={name} />
      {isRunning && <span className="sr-only">(running)</span>}
    </span>
    <span className="h-2.5 overflow-hidden rounded-full bg-raised sm:h-3">
      <span
        className="block h-full rounded-full bg-[--bar-color]"
        style={{
          width: max ? `${(value / max) * 100}%` : 0,
          minWidth: value > 0 ? 2 : 0,
        }}
      />
    </span>
    <span
      className={cn(
        'text-right tabular-nums',
        isRunning
          ? 'animate-pulse text-foreground motion-reduce:animate-none'
          : 'text-muted-foreground',
      )}
    >
      {formatDuration(value)}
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
}: {
  title: string;
  dates: string;
  emptyText: string;
  items: ActivityBar[];
  timer: RunningTimer | null;
  // When `items` were counted; live time of `timer` after it is added
  totalsCountedAt: number;
}) => {
  const liveSeconds = useLiveSeconds(timer, totalsCountedAt);
  const runningId = timer?.activityId ?? null;
  const { bars, others } = groupBars(
    items.map((item) =>
      item.id === runningId
        ? { ...item, value: item.value + liveSeconds }
        : item,
    ),
    runningId,
  );
  const total = sumValues(bars) + (others?.value ?? 0);
  const max = Math.max(
    0,
    ...bars.map(({ value }) => value),
    others?.value ?? 0,
  );

  return (
    <StatisticsCard
      title={title}
      dates={dates}
      total={total}
      emptyText={emptyText}
      emptyIcon={ChartBarHorizontal}
    >
      {bars.length > 0 ? (
        <ul className="grid grid-cols-[6rem_minmax(0,1fr)_auto] gap-x-2.5 gap-y-3.5 text-[13px] sm:grid-cols-[7.5rem_minmax(0,1fr)_auto] sm:gap-x-3 sm:gap-y-3 sm:text-sm">
          {bars.map(({ id, name, color, value }) => (
            <Row
              key={id}
              name={name}
              color={color}
              value={value}
              max={max}
              isRunning={id === runningId}
            />
          ))}
          {others && (
            <Row
              name={`Others: ${others.names.join(', ')}`}
              color={OTHERS_COLOR}
              value={others.value}
              max={max}
            />
          )}
        </ul>
      ) : null}
    </StatisticsCard>
  );
};
