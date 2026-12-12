import type { ReactNode } from 'react';
import type { Icon } from '@phosphor-icons/react';

import { formatDuration } from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

export const STATISTICS_GRID_CLASSES = 'grid gap-3 sm:gap-5 lg:grid-cols-2';
export const STATISTICS_TITLE_CLASSES = 'mb-5 flex flex-col gap-1 md:mb-7';

// Under the page title while a timer runs; a component, as the loading
// skeleton shows it too
export const RunningTimerNote = () => (
  <p className="text-[15px] text-muted-foreground">
    Totals include the timer that is running now.
  </p>
);

export const STATISTICS_CARD_CLASSES = cn(
  'flex flex-col gap-3.5 rounded-card border bg-card p-4',
  'sm:gap-5 sm:p-6',
);
export const STATISTICS_HEADER_CLASSES =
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
  children,
}: {
  title: string;
  dates: string;
  total: number;
  emptyText: string;
  emptyIcon: Icon;
  children?: ReactNode;
}) => (
  <section className={STATISTICS_CARD_CLASSES}>
    <div className={STATISTICS_HEADER_CLASSES}>
      <h2 className="text-base sm:text-lg">{title}</h2>
      <span
        className={cn(
          'text-right text-xl font-light tabular-nums sm:text-2xl',
          !children && 'text-muted-foreground',
        )}
      >
        {formatDuration(total)}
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
