import { cn } from '@/lib/utils/common';

const SECTION_CLASSES = cn(
  'mx-auto flex max-w-content flex-col items-center gap-12 px-5 py-24',
  'text-center',
  'sm:px-8 md:flex-row md:text-left',
);
const TEXT_COLUMN_CLASSES = cn(
  'flex min-w-0 flex-col items-center gap-4',
  'md:flex-1 md:items-start',
);

export const WEEK_BARS = [40, 72, 55, 90, 64, 28, 48];

export const WeekBars = ({ className }: { className?: string }) => (
  <div className={cn('flex items-end gap-2.5', className)} aria-hidden="true">
    {WEEK_BARS.map((height, i) => (
      <div
        key={i}
        className={cn('flex-1 rounded-b-sm rounded-t-md bg-secondary', {
          'bg-accent': i === 3,
          'bg-[#EF5B3A]': i === 1,
        })}
        style={{ height: `${height}%` }}
      />
    ))}
  </div>
);

export const StatsSection = () => (
  <section className={SECTION_CLASSES}>
    <div className={TEXT_COLUMN_CLASSES}>
      <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-tight">
        Then look back at the week.
      </h2>
      <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
        Totals per day and per activity, split correctly at midnight in your
        time zone. Spot the days that slipped and the habits that stuck.
      </p>
    </div>
    <WeekBars className="h-40 w-full min-w-0 md:flex-1" />
  </section>
);
