import { Play, Stop } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { Skeleton } from '@/ui/common/skeleton';
import { LiveDot } from '@/ui/common/live-dot';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useRunningActivitySeconds, useTimer } from '@/ui/timer/timer-provider';
import type { ActivityView } from '@/ui/types';
import { cn } from '@/lib/utils/common';

const IDLE_CARD_CLASSES = cn(
  'flex animate-tracker-stop items-center bg-card',
  'motion-reduce:animate-none',
);
const STOPPED_AGO_CLASSES = cn(
  'text-[15px] text-muted-foreground',
  'lg:order-first lg:text-sm lg:font-bold',
);

export type TrackerActivity = Pick<
  ActivityView,
  'id' | 'name' | 'icon' | 'colorVars'
>;

const SWAP_IN_CLASSES = cn(
  'duration-200 animate-in fade-in-0 slide-in-from-bottom-1',
  'motion-reduce:animate-none',
);

// Sizes of the large tracker, shared with the idle one; the minimum heights
// are the running card's, so the card keeps its size when a timer starts or
// stops
const LARGE = {
  card: cn(
    'min-h-[87px] gap-3 rounded-card border-1.5 p-4',
    'xs:min-h-[95px] md:min-h-[120px] md:gap-5 md:px-7 md:py-6',
    'lg:min-h-[115px]',
  ),
  tile: 'h-12 w-12 rounded-[14px] md:h-14 md:w-14 md:rounded-2xl',
  label: 'hidden items-center gap-2 text-sm font-bold lg:flex',
  name: cn(
    'flex items-center gap-1.5 text-[17px] font-extrabold leading-tight',
    'md:text-xl md:leading-tight lg:text-2xl lg:leading-tight',
  ),
  // Line heights go after the sizes: tailwind-merge drops them before a size
  timeBelowName:
    'text-[26px] leading-none xs:text-[34px] md:text-[40px] lg:hidden',
  timeBesideName: 'hidden text-[56px] leading-none lg:block',
  button: 'h-12 w-12 flex-none rounded-full xs:h-14 xs:w-14 md:h-16 md:w-16',
};

// Length of the current run, live
const RunTime = ({ className }: { className: string }) => {
  const [hours, minutes, seconds] = useCalculateTimeValues(
    useRunningActivitySeconds(),
  );

  return (
    <span
      className={cn('font-light tabular-nums text-primary', className)}
      suppressHydrationWarning
    >
      {`${hours}:${minutes}:${seconds}`}
    </span>
  );
};

// The running timer: compact in the sidebar and above the navigation on
// mobile devices, large on the dashboard
export const Tracker = ({
  activity,
  size,
  className,
}: {
  activity: TrackerActivity;
  size: 'compact' | 'large';
  className?: string;
}) => {
  const { stop } = useTimer();
  const isLarge = size === 'large';

  return (
    <section
      aria-label="Running timer"
      className={cn(
        'flex items-center border-accent shadow-running',
        isLarge
          ? cn(LARGE.card, 'animate-tracker-start motion-reduce:animate-none')
          : 'gap-2.5 rounded-2xl border-1.5 p-2 pl-2.5',
        className,
      )}
    >
      <ActivityTile
        icon={activity.icon}
        colorVars={activity.colorVars}
        iconSize={isLarge ? 28 : 22}
        className={isLarge ? LARGE.tile : 'h-10 w-10 rounded-xl'}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {isLarge && (
          <span className={cn(LARGE.label, SWAP_IN_CLASSES, 'text-primary')}>
            <LiveDot />
            Running
          </span>
        )}
        <span
          className={
            isLarge
              ? LARGE.name
              : 'flex items-center gap-1.5 text-[15px] font-bold leading-tight'
          }
        >
          <span className={cn('flex', isLarge && 'lg:hidden')}>
            <LiveDot />
          </span>
          <ActivityName name={activity.name} />
        </span>
        <RunTime
          className={
            isLarge
              ? cn(LARGE.timeBelowName, SWAP_IN_CLASSES, 'duration-300')
              : 'text-lg leading-tight'
          }
        />
      </div>
      {isLarge && (
        <RunTime className={cn(LARGE.timeBesideName, SWAP_IN_CLASSES)} />
      )}
      <Button
        size="icon"
        className={isLarge ? LARGE.button : 'h-11 w-11 flex-none rounded-full'}
        aria-label={`Stop ${activity.name}`}
        onClick={stop}
      >
        <Stop weight="fill" size={isLarge ? 20 : 14} />
      </Button>
    </section>
  );
};

export const IdleTracker = ({
  activity,
  stoppedAgo,
  onContinue,
}: {
  activity: TrackerActivity | undefined;
  stoppedAgo: string;
  onContinue: () => void;
}) => (
  <section aria-label="Timer" className={cn(IDLE_CARD_CLASSES, LARGE.card)}>
    {activity && (
      <ActivityTile
        icon={activity.icon}
        colorVars={activity.colorVars}
        iconSize={28}
        className={cn(LARGE.tile, 'opacity-85')}
      />
    )}
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      {activity ? (
        <>
          <span className={cn(LARGE.name, 'text-muted-foreground')}>
            <ActivityName name={activity.name} />
          </span>
          <span
            className={cn(
              STOPPED_AGO_CLASSES,
              SWAP_IN_CLASSES,
              'duration-300 lg:duration-200',
            )}
          >
            Stopped {stoppedAgo}
          </span>
        </>
      ) : (
        <span className={LARGE.name}>Start an activity below</span>
      )}
    </div>
    {activity && (
      <>
        <Button
          variant="outline"
          size="icon"
          className={cn(LARGE.button, 'lg:hidden')}
          aria-label={`Continue ${activity.name}`}
          onClick={onContinue}
        >
          <Play weight="fill" size={20} />
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="hidden lg:inline-flex"
          onClick={onContinue}
        >
          <Play weight="fill" size={14} />
          Continue
        </Button>
      </>
    )}
  </section>
);

export const TrackerSkeleton = () => (
  <section className={cn('flex items-center bg-card', LARGE.card)}>
    <Skeleton className={LARGE.tile} />
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-6 w-40" />
    </div>
    <Skeleton className="hidden h-12 w-60 lg:block" />
    <Skeleton className={LARGE.button} />
  </section>
);
