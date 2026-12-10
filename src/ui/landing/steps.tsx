import Link from 'next/link';
import { ReactNode } from 'react';

import { GoogleLogo } from '@/ui/common/google-logo';
import { DemoClock } from '@/ui/landing/demo-clock';
import { PUBLIC_ROUTES } from '@/lib/routes';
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
const CHIPS_CLASSES = cn(
  'flex flex-wrap justify-center gap-2 pt-2',
  'md:justify-start',
);
const RUNNING_TIMER_CLASSES = cn(
  'flex w-full max-w-sm items-center gap-3.5 rounded-2xl border-1.5',
  'border-accent bg-background px-4 py-3.5 text-left',
  'md:max-w-none',
);
const STOP_BUTTON_CLASSES =
  'flex h-10 w-10 items-center justify-center rounded-full bg-accent';
const AUTH_LINK_CLASSES = cn(
  'flex min-h-11 items-center justify-center gap-2.5 rounded-xl border',
  'border-border text-sm transition-colors',
  'hover:border-foreground/40 focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring',
);
const CHIP_CLASSES =
  'rounded-full border border-border bg-background px-3.5 py-2 text-sm';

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
                className={cn(AUTH_LINK_CLASSES, 'bg-background font-semibold')}
              >
                <GoogleLogo className="shrink-0" />
                Continue with Google
              </Link>
              <Link
                href={PUBLIC_ROUTES.signUp}
                className={cn(
                  AUTH_LINK_CLASSES,
                  'text-muted-foreground hover:text-foreground',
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
            <div className={CHIPS_CLASSES} aria-hidden="true">
              <span className={CHIP_CLASSES}>Deep work</span>
              <span className={CHIP_CLASSES}>Reading</span>
              <span className={CHIP_CLASSES}>Cycling</span>
              <span
                className={cn(
                  CHIP_CLASSES,
                  'border-dashed text-muted-foreground',
                )}
              >
                + New
              </span>
            </div>
          </Step>
          <Step
            number={3}
            title="Press play"
            text="One timer at a time. Starting another stops the first, so nothing overlaps."
          >
            <div className={RUNNING_TIMER_CLASSES} aria-hidden="true">
              <span className={STOP_BUTTON_CLASSES}>
                <span className="h-2.5 w-2.5 rounded-sm bg-accent-foreground" />
              </span>
              <span className="flex-1 text-base font-semibold">Reading</span>
              <span className="text-xl text-primary">
                <DemoClock startSeconds={833} showHours={false} />
              </span>
            </div>
          </Step>
        </ol>
      </div>
    </div>
  </section>
);
