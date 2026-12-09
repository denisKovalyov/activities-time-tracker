'use client';

import type { CSSProperties } from 'react';
import { Stop } from '@phosphor-icons/react';

import { ActivityName } from '@/ui/common/activity-name';
import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { LiveDot } from '@/ui/common/live-dot';
import { RunTime } from '@/ui/timer/run-time';
import { useTimer } from '@/ui/timer/timer-provider';
import type { Activity } from '@/lib/types';
import { cn } from '@/lib/utils/common';

export type TrackerActivity = Pick<Activity, 'id' | 'name' | 'icon'> & {
  colorVars: CSSProperties;
};

// The running timer: compact in the sidebar and above the phone navigation,
// large on the dashboard, where from lg the time moves next to the name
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
  const large = size === 'large';

  return (
    <section
      aria-label="Running timer"
      className={cn(
        'flex items-center border-1.5 border-accent shadow-running',
        large
          ? 'gap-3 rounded-card p-4 md:gap-5 md:px-7 md:py-6'
          : 'gap-2.5 rounded-2xl p-2 pl-2.5',
        className,
      )}
    >
      <ActivityTile
        icon={activity.icon}
        colorVars={activity.colorVars}
        iconSize={large ? 28 : 22}
        className={
          large
            ? 'h-12 w-12 rounded-[14px] md:h-14 md:w-14 md:rounded-2xl'
            : 'h-10 w-10 rounded-xl'
        }
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {large && (
          <span className="hidden items-center gap-2 text-sm font-bold text-primary lg:flex">
            <LiveDot />
            Running
          </span>
        )}
        <span
          className={cn(
            'flex items-center gap-1.5 leading-tight',
            large
              ? 'text-[17px] font-extrabold md:text-xl lg:text-2xl'
              : 'text-[15px] font-bold',
          )}
        >
          <span className={cn('flex', large && 'lg:hidden')}>
            <LiveDot />
          </span>
          <ActivityName name={activity.name} />
        </span>
        <RunTime
          className={
            large
              ? 'text-[26px] leading-none xs:text-[34px] md:text-[40px] lg:hidden'
              : 'text-lg leading-tight'
          }
        />
      </div>
      {large && (
        <RunTime className="hidden text-[56px] leading-none lg:block" />
      )}
      <Button
        size="icon"
        className={cn(
          'flex-none rounded-full',
          large ? 'h-12 w-12 xs:h-14 xs:w-14 md:h-16 md:w-16' : 'h-11 w-11',
        )}
        aria-label={`Stop ${activity.name}`}
        onClick={stop}
      >
        <Stop weight="fill" size={large ? 20 : 14} />
      </Button>
    </section>
  );
};
