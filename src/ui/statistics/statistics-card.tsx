import type { ReactNode } from 'react';

import { formatDuration } from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

// `children` is the chart; without it the card shows `emptyText`
export const StatisticsCard = ({
  title,
  dates,
  total,
  emptyText,
  children,
}: {
  title: string;
  dates: string;
  total: number;
  emptyText: string;
  children?: ReactNode;
}) => (
  <section className="flex flex-col gap-3.5 rounded-card border bg-card p-4 sm:gap-5 sm:p-6">
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-0.5">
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
    {children ?? (
      <p className="text-[15px] text-muted-foreground">{emptyText}</p>
    )}
  </section>
);
