import { Skeleton } from '@/ui/common/skeleton';
import { useTotalSeconds } from '@/ui/timer/timer-provider';
import { type Day, formatWeekday } from '@/lib/utils/day';
import { formatDuration } from '@/lib/utils/time-format';

const TrackedToday = () => (
  <span
    className="text-2xl font-light tabular-nums md:text-[28px]"
    suppressHydrationWarning
  >
    {formatDuration(useTotalSeconds())}
  </span>
);

const HEADER_CLASSES =
  'flex flex-wrap items-end justify-between gap-x-4 gap-y-2';
const TITLE_CLASSES = 'text-[28px] leading-tight md:text-[34px]';

export const DashboardHeader = ({ today }: { today: Day }) => (
  <div className={HEADER_CLASSES}>
    <div className="flex flex-col gap-1">
      <h1 className={TITLE_CLASSES}>Today</h1>
      <span className="text-[15px] text-muted-foreground">
        <span className="xs:hidden">{formatWeekday(today, 'short')}</span>
        <span className="hidden xs:inline">{formatWeekday(today)}</span>
      </span>
    </div>
    <div className="ml-auto flex flex-col items-end gap-0.5">
      <span className="text-sm text-muted-foreground">Tracked today</span>
      <TrackedToday />
    </div>
  </div>
);

export const DashboardHeaderSkeleton = () => (
  <div className={HEADER_CLASSES}>
    <div className="flex flex-col gap-1">
      <h1 className={TITLE_CLASSES}>Today</h1>
      <Skeleton className="my-1 h-[15px] w-44" />
    </div>
    <div className="ml-auto flex flex-col items-end gap-0.5">
      <span className="text-sm text-muted-foreground">Tracked today</span>
      <Skeleton className="my-1 h-6 w-28 md:h-7" />
    </div>
  </div>
);
