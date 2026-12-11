import Link from 'next/link';
import { ReactNode } from 'react';
import { Stop } from '@phosphor-icons/react/dist/ssr';

import { ActivityTile } from '@/ui/common/activity-tile';
import { buttonVariants } from '@/ui/common/button';
import { GoogleLogo } from '@/ui/common/google-logo';
import { LiveDot } from '@/ui/common/live-dot';
import { DemoClock } from '@/ui/landing/demo-clock';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { getActivityColorVars } from '@/lib/utils/activity-color';
import { cn } from '@/lib/utils/common';

const STEP_CLASSES = cn(
  'flex flex-col items-center gap-4 text-center',
  'md:items-start md:text-left',
);
const NUMBER_CLASSES = cn(
  'mb-2 flex h-10 w-10 items-center justify-center rounded-full border-2',
  'border-accent bg-card text-base font-extrabold text-primary',
);
const CONTENT_CLASSES = cn(
  'mx-auto flex max-w-content flex-col gap-14 px-5 py-24',
  'sm:px-8',
);
const HEADING_CLASSES = cn(
  'flex flex-col items-center gap-3.5 text-center',
  'md:items-start md:text-left',
);
const LINE_CLASSES = cn(
  'absolute left-5 right-5 top-[19px] hidden h-0.5 bg-gradient-to-r',
  'from-accent to-border',
  'md:block',
);
// Two rows at most: pt-2 + 2 chips of 48 px + gap-2 + pb-1 for the border
const CHIPS_CLASSES = cn(
  'flex max-h-[116px] flex-wrap justify-center gap-2 overflow-hidden',
  'pb-1 pt-2',
  'md:justify-start',
);
const RUNNING_TIMER_CLASSES = cn(
  'flex w-full max-w-xs items-center gap-2.5 rounded-2xl border-1.5',
  'border-accent bg-background p-2 pl-2.5 text-left shadow-running',
);
const STOP_BUTTON_CLASSES = cn(
  'flex h-11 w-11 flex-none items-center justify-center rounded-full',
  'bg-accent text-accent-foreground',
);
const TIMER_NAME_CLASSES =
  'flex items-center gap-1.5 text-[15px] font-bold leading-tight';
const TIMER_TIME_CLASSES =
  'text-lg font-light tabular-nums leading-tight text-primary';
const CHIP_CLASSES = cn(
  'inline-flex min-h-12 items-center gap-2.5 rounded-full border bg-raised',
  'py-1.5 pl-1.5 pr-3.5 text-[15px] font-bold',
);
const NEW_CHIP_CLASSES = cn(
  'inline-flex min-h-12 items-center rounded-full border border-dashed px-3.5',
  'text-[15px] font-bold text-muted-foreground',
);

const CHIPS = [
  { name: 'Gym', icon: 'Barbell', color: '7FD1A8' },
  { name: 'Work', icon: 'Briefcase', color: 'EF5B3A' },
  { name: 'Reading', icon: 'BookOpen', color: '8FC1D4' },
].map((chip) => ({ ...chip, colorVars: getActivityColorVars(chip.color) }));
const [, , READING] = CHIPS;

const Step = ({
  number,
  title,
  text,
  children,
}: {
  number: number;
  title: string;
  text: string;
  children: ReactNode;
}) => (
  <li className={STEP_CLASSES}>
    <span className={NUMBER_CLASSES}>{number}</span>
    <h3 className="m-0 text-2xl">{title}</h3>
    <p className="text-base leading-relaxed text-muted-foreground">{text}</p>
    {children}
  </li>
);

// Made-up activities for the landing, drawn like the starter chips on the
// first-run dashboard
const DemoActivities = ({ className }: { className: string }) => (
  <div className={className} aria-hidden="true">
    {CHIPS.map((chip) => (
      <span key={chip.name} className={CHIP_CLASSES}>
        <ActivityTile
          icon={chip.icon}
          colorVars={chip.colorVars}
          iconSize={20}
          className="h-9 w-9 rounded-full"
        />
        {chip.name}
      </span>
    ))}
    <span className={NEW_CHIP_CLASSES}>+ New</span>
  </div>
);

// Like the compact running timer in the sidebar
const DemoTracker = () => (
  <div className={RUNNING_TIMER_CLASSES} aria-hidden="true">
    <ActivityTile
      icon={READING.icon}
      colorVars={READING.colorVars}
      iconSize={22}
      className="h-10 w-10 rounded-xl"
    />
    <span className="flex min-w-0 flex-1 flex-col gap-1">
      <span className={TIMER_NAME_CLASSES}>
        <LiveDot />
        {READING.name}
      </span>
      <span className={TIMER_TIME_CLASSES}>
        <DemoClock startSeconds={833} />
      </span>
    </span>
    <span className={STOP_BUTTON_CLASSES}>
      <Stop weight="fill" size={14} />
    </span>
  </div>
);

export const Steps = () => (
  <section className="border-y border-border bg-card">
    <div className={CONTENT_CLASSES}>
      <div className={HEADING_CLASSES}>
        <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-tight">
          Set up in a minute.
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          No templates, no onboarding tour. Three short steps and the clock is
          yours.
        </p>
      </div>
      <div className="relative">
        <div className={LINE_CLASSES} aria-hidden="true" />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          <Step
            number={1}
            title="Sign up"
            text="With email or Google. Nothing to install, works on your phone too."
          >
            <div className="flex w-full max-w-xs flex-col gap-2 pt-2">
              <Link
                href={PUBLIC_ROUTES.signUp}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'bg-background px-3',
                )}
              >
                <GoogleLogo size="18" className="shrink-0" />
                Continue with Google
              </Link>
              <Link
                href={PUBLIC_ROUTES.signUp}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'px-3',
                )}
              >
                Sign up with email
              </Link>
            </div>
          </Step>
          <Step
            number={2}
            title="Name what you do"
            text="Work, reading, the gym, a side project. Pick an icon and a color for each."
          >
            <DemoActivities className={CHIPS_CLASSES} />
          </Step>
          <Step
            number={3}
            title="Press play"
            text="One timer at a time. Starting another stops the first, so nothing overlaps."
          >
            <DemoTracker />
          </Step>
        </ol>
      </div>
    </div>
  </section>
);
