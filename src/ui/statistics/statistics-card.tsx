import Link from 'next/link';
import type { ReactNode } from 'react';

import { formatDuration } from '@/lib/utils/time-format';
import { PROTECTED_ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils/common';

// `children` is the chart; without it the card says nothing was tracked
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
      <>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          {emptyText} Start a timer on the dashboard and it shows up here.
        </p>
        <Link
          href={PROTECTED_ROUTES.dashboard}
          className="self-start rounded-sm text-[15px] font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Go to the dashboard
        </Link>
      </>
    )}
  </section>
);
