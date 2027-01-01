import { Skeleton } from '@/ui/common/skeleton';
import { useTotalSeconds } from '@/ui/timer/timer-provider';
import { type Day, formatWeekday } from '@/lib/utils/day';
import { formatDuration } from '@/lib/utils/time-format';
import { cn } from '@/lib/utils/common';

const HEADER_CLASSES = cn(
  'grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1',
  "[grid-template-areas:'title_total'_'date_label']",
  'text-[15px] text-muted-foreground',
  "lg:items-end lg:[grid-template-areas:'title_label'_'date_total']",
);
const TITLE_CLASSES = cn(
  'text-[28px] leading-tight text-foreground [grid-area:title]',
  'md:text-[34px]',
);
const TOTAL_CLASSES = cn(
  'text-right text-2xl font-light tabular-nums text-foreground',
  '[grid-area:total]',
  'md:text-[28px] lg:self-baseline',
);

const TrackedToday = () => (
  <span className={TOTAL_CLASSES} suppressHydrationWarning>
    {formatDuration(useTotalSeconds())}
  </span>
);

export const DashboardHeader = ({ today }: { today: Day }) => (
  <div className={HEADER_CLASSES}>
    <h1 className={TITLE_CLASSES}>Today</h1>
    <TrackedToday />
    <span className="[grid-area:date] lg:self-baseline">
      <span className="xs:hidden">{formatWeekday(today, 'short')}</span>
      <span className="hidden xs:inline">{formatWeekday(today)}</span>
    </span>
    <span className="text-right [grid-area:label]">Total</span>
  </div>
);

export const DashboardHeaderSkeleton = () => (
  <div className={HEADER_CLASSES}>
    <h1 className={TITLE_CLASSES}>Today</h1>
    <Skeleton className="h-6 w-24 justify-self-end [grid-area:total] md:h-7 lg:h-8" />
    <Skeleton className="my-1 h-[15px] w-44 [grid-area:date]" />
    <span className="text-right [grid-area:label]">Total</span>
  </div>
);
