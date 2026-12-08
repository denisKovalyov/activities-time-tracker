import Link from 'next/link';
import { ReactNode } from 'react';

import { GoogleLogo } from '@/ui/common/google-logo';
import { DemoClock } from '@/ui/landing/demo-clock';
import { PUBLIC_ROUTES } from '@/lib/routes';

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
  <li className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
    <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-card text-[17px] font-extrabold text-primary">
      {number}
    </span>
    <h3 className="m-0 text-2xl">{title}</h3>
    <p className="text-[17px] leading-relaxed text-muted-foreground">{text}</p>
    {children}
  </li>
);

const authLink =
  'flex min-h-11 items-center justify-center gap-2.5 rounded-xl border border-border text-[15px] leading-none transition-colors hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const chip =
  'rounded-full border border-border bg-background px-3.5 py-2 text-[15px]';

export const Steps = () => (
  <section className="border-y border-border bg-card">
    <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-5 py-24 sm:px-8">
      <div className="flex flex-col items-center gap-3.5 text-center md:items-start md:text-left">
        <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-tight">
          Set up in a minute.
        </h2>
        <p className="max-w-[560px] text-lg leading-relaxed text-muted-foreground">
          No templates, no onboarding tour. Three short steps and the clock is
          yours.
        </p>
      </div>
      <div className="relative">
        <div
          className="absolute left-5 right-5 top-[19px] hidden h-0.5 bg-gradient-to-r from-accent to-border md:block"
          aria-hidden="true"
        />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          <Step
            number={1}
            title="Sign up"
            text="With email or Google. Nothing to install, works on your phone too."
          >
            <div className="flex w-full max-w-[300px] flex-col gap-2 pt-2">
              <Link
                href={PUBLIC_ROUTES.signUp}
                className={`${authLink} bg-background font-semibold`}
              >
                <GoogleLogo className="shrink-0" />
                <span className="pt-0.5">Continue with Google</span>
              </Link>
              <Link
                href={PUBLIC_ROUTES.signUp}
                className={`${authLink} text-muted-foreground hover:text-foreground`}
              >
                <span className="pt-0.5">Sign up with email</span>
              </Link>
            </div>
          </Step>
          <Step
            number={2}
            title="Name what you do"
            text="Work, reading, the gym, a side project. Pick an icon and a color for each."
          >
            <div
              className="flex flex-wrap justify-center gap-2 pt-2 md:justify-start"
              aria-hidden="true"
            >
              <span className={chip}>Deep work</span>
              <span className={chip}>Reading</span>
              <span className={chip}>Cycling</span>
              <span className={`${chip} border-dashed text-muted-foreground`}>
                + New
              </span>
            </div>
          </Step>
          <Step
            number={3}
            title="Press play"
            text="One timer at a time. Starting another stops the first, so nothing overlaps."
          >
            <div
              className="flex w-full max-w-[360px] items-center gap-3.5 rounded-2xl border-[1.5px] border-accent bg-background px-4 py-3.5 text-left md:max-w-none"
              aria-hidden="true"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <span className="h-2.5 w-2.5 rounded-sm bg-accent-foreground" />
              </span>
              <span className="flex-1 text-[17px] font-semibold">Reading</span>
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
