import Link from 'next/link';
import { ReactNode } from 'react';

import { Logo } from '@/ui/common/logo';
import { EmptyPagesProvider } from '@/ui/layout/empty-pages';
import { KeepDataFresh } from '@/ui/layout/keep-data-fresh';
import { MiniTracker } from '@/ui/layout/mini-tracker';
import { BottomNavigation, SidebarNavigation } from '@/ui/layout/navigation';
import { PageName } from '@/ui/layout/page-name';
import { TitleTimer } from '@/ui/layout/title-timer';
import { SignOutIconButton, UserBlock } from '@/ui/layout/user-block';
import { TimerProvider } from '@/ui/timer/timer-provider';
import { dbListActivities } from '@/lib/db/activities';
import { dbHasTime, dbReadTimerAndTotals } from '@/lib/db/time-entries';
import { dbGetUserById } from '@/lib/db/users';
import { getActivityColorVars } from '@/lib/utils/activity-color';
import { addDays, getMonthStart, toDay } from '@/lib/utils/day';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { PROTECTED_ROUTES } from '@/lib/routes';
import { getUserTimeZone } from '@/app/(content)/next-api-helpers';
import { cn } from '@/lib/utils/common';

const SIDEBAR_CLASSES = cn(
  'hidden w-[248px] flex-none flex-col gap-7 border-r bg-card px-4 py-6',
  'md:flex',
);
const MOBILE_HEADER_CLASSES = cn(
  'flex flex-none items-center gap-2.5 px-4 pb-2 pt-4',
  'md:hidden',
);
const PAGE_NAME_CLASSES =
  'flex-1 truncate text-[22px] font-extrabold leading-tight';
const MAIN_CLASSES = cn(
  'flex-1 overflow-auto px-4 pb-4 pt-2',
  'md:px-10 md:pb-12 md:pt-8',
);

export default async function Layout({ children }: { children: ReactNode }) {
  const [userId, timeZone] = await Promise.all([
    getUserId(),
    getUserTimeZone(),
  ]);
  // The client adds live time of the running timer on top of the totals
  const now = new Date();
  const today = toDay(now, timeZone);

  // The statistics page shows the last 7 days and the month
  const weekAgo = addDays(today, -6);
  const monthStart = getMonthStart(today);
  const statisticsFrom = weekAgo < monthStart ? weekAgo : monthStart;

  const [user, activities, { timer, lastStopped, totals }, hasStatistics] =
    await Promise.all([
      dbGetUserById(userId),
      dbListActivities(userId),
      dbReadTimerAndTotals(userId, { from: today, to: today, timeZone, now }),
      dbHasTime(userId, { from: statisticsFrom, to: today, timeZone, now }),
    ]);
  if (!user) throw new Error('User not found.');

  const trackerActivities = activities.map(({ id, name, icon, color }) => ({
    id,
    name,
    icon,
    colorVars: getActivityColorVars(color),
  }));

  return (
    <TimerProvider
      timer={timer}
      lastStopped={lastStopped}
      totals={totals}
      totalsCountedAt={now.getTime()}
    >
      <KeepDataFresh day={today} timeZone={timeZone} />
      <TitleTimer activities={trackerActivities} />

      <div className="flex h-dvh w-full">
        <aside className={SIDEBAR_CLASSES}>
          <Link
            href={PROTECTED_ROUTES.dashboard}
            className="flex items-center gap-2.5 px-2"
          >
            <span className="h-8 w-8 -translate-y-0.5">
              <Logo />
            </span>
            <span className="text-lg font-extrabold">
              {process.env.APP_SHORT_NAME}
            </span>
          </Link>
          <SidebarNavigation />
          <div className="mt-auto flex flex-col gap-3">
            <MiniTracker
              activities={trackerActivities}
              className="bg-background"
            />
            <UserBlock name={user.name} email={user.email} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className={MOBILE_HEADER_CLASSES}>
            <Link
              href={PROTECTED_ROUTES.dashboard}
              className="h-[30px] w-[30px] -translate-y-0.5"
              aria-label="Dashboard"
            >
              <Logo />
            </Link>
            <PageName className={PAGE_NAME_CLASSES} />
            <SignOutIconButton variant="outline" />
          </header>

          <main className={MAIN_CLASSES}>
            <EmptyPagesProvider
              dashboard={!activities.length}
              statistics={!hasStatistics}
            >
              {children}
            </EmptyPagesProvider>
          </main>

          <div className="flex-none md:hidden">
            <MiniTracker
              activities={trackerActivities}
              className="mx-4 mb-2 bg-card"
            />
            <BottomNavigation />
          </div>
        </div>
      </div>
    </TimerProvider>
  );
}
