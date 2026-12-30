import type { ReactNode } from 'react';
import type { Icon } from '@phosphor-icons/react';

import { Skeleton } from '@/ui/common/skeleton';
import { formatDuration } from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

export const STATISTICS_GRID_CLASSES = 'grid gap-3 sm:gap-5 lg:grid-cols-2';
export const STATISTICS_TITLE_CLASSES = 'mb-5 flex flex-col gap-1 md:mb-7';

// Page subtitle; a component, as the loading skeleton shows it too
export const RunningTimerNote = () => (
  <p className="text-[15px] text-muted-foreground">
    Totals include the timer that is running now.
  </p>
);

const CARD_CLASSES = cn(
  'flex flex-col gap-3.5 rounded-card border bg-card p-4',
  'sm:gap-5 sm:p-6',
);
const HEADER_CLASSES =
  'grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-0.5';
const EMPTY_CLASSES = cn(
  'flex min-h-32 flex-1 flex-col items-center justify-center gap-3',
  'text-center text-[15px] text-muted-foreground',
);

// `children` is the chart; without it the card shows `emptyText`
export const StatisticsCard = ({
  title,
  dates,
  total,
  emptyText,
  emptyIcon: EmptyIcon,
  withSeconds = false,
  children,
}: {
  title: string;
  dates: string;
  total: number;
  withSeconds?: boolean;
  emptyText: string;
  emptyIcon: Icon;
  children?: ReactNode;
}) => (
  <section className={CARD_CLASSES}>
    <div className={HEADER_CLASSES}>
      <h2 className="text-base sm:text-lg">{title}</h2>
      <span
        className={cn(
          'text-right text-xl font-light tabular-nums sm:text-2xl',
          !children && 'text-muted-foreground',
        )}
      >
        {formatDuration(total, { withSeconds })}
      </span>
      <span className="text-sm text-muted-foreground">{dates}</span>
      <span className="text-right text-sm text-muted-foreground">Total</span>
    </div>
    {children || (
      <div className={EMPTY_CLASSES}>
        <EmptyIcon size={48} weight="light" aria-hidden />
        <p>{emptyText}</p>
      </div>
    )}
  </section>
);

export const StatisticsCardSkeleton = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className={CARD_CLASSES}>
    {/* Centred to preserve the original height, which differs otherwise
        because a skeleton has no baseline (no text) */}
    <div className={cn(HEADER_CLASSES, 'items-center')}>
      <h2 className="text-base sm:text-lg">{title}</h2>
      <Skeleton className="my-1 ml-auto h-5 w-20 sm:h-6" />
      <Skeleton className="my-0.5 h-4 w-28" />
      <span className="text-right text-sm text-muted-foreground">Total</span>
    </div>
    {children}
  </section>
);
