import Link from 'next/link';
import { ReactNode } from 'react';

import { Logo } from '@/ui/common/logo';
import { KeepDataFresh } from '@/ui/layout/keep-data-fresh';
import { BarMiniPlayer, SidebarMiniPlayer } from '@/ui/layout/mini-player';
import { BottomNavigation, SidebarNavigation } from '@/ui/layout/navigation';
import { PageName } from '@/ui/layout/page-name';
import { UserBlock } from '@/ui/layout/user-block';
import { UserMenu } from '@/ui/layout/user-menu';
import { TimerProvider } from '@/ui/timer/timer-provider';
import { dbListActivities } from '@/lib/db/activities';
import { dbReadTimerAndTotals } from '@/lib/db/time-entries';
import { dbGetUserById } from '@/lib/db/users';
import { activityColorVars } from '@/lib/utils/activity-color';
import { toDay } from '@/lib/utils/day';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { PROTECTED_ROUTES } from '@/lib/routes';
import { getUserTimeZone } from '@/app/(content)/next-api-helpers';

export default async function Layout({ children }: { children: ReactNode }) {
  const [userId, timeZone] = await Promise.all([
    getUserId(),
    getUserTimeZone(),
  ]);
  // The client adds live time of the running timer on top of the totals
  const now = new Date();
  const today = toDay(now, timeZone);

  const [user, activities, { timer, totals }] = await Promise.all([
    dbGetUserById(userId),
    dbListActivities(userId),
    dbReadTimerAndTotals(userId, { from: today, to: today, timeZone, now }),
  ]);
  if (!user) throw new Error('User not found.');

  const playerActivities = activities.map(({ id, name, icon, color }) => ({
    id,
    name,
    icon,
    colorVars: activityColorVars(color),
  }));

  return (
    <TimerProvider
      timer={timer}
      totals={totals}
      totalsCountedAt={now.getTime()}
    >
      <KeepDataFresh day={today} timeZone={timeZone} />

      <div className="flex h-dvh w-full">
        <aside className="hidden w-[248px] flex-none flex-col gap-7 border-r bg-card px-4 py-6 md:flex">
          <Link
            href={PROTECTED_ROUTES.dashboard}
            className="flex items-center gap-2.5 px-2"
          >
            <span className="h-8 w-8">
              <Logo />
            </span>
            <span className="text-lg font-extrabold">Activities</span>
          </Link>
          <SidebarNavigation />
          <div className="mt-auto flex flex-col gap-3">
            <SidebarMiniPlayer activities={playerActivities} />
            <UserBlock name={user.name} email={user.email} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-none items-center gap-2.5 px-4 pb-2 pt-4 md:hidden">
            <Link
              href={PROTECTED_ROUTES.dashboard}
              className="h-[30px] w-[30px]"
              aria-label="Dashboard"
            >
              <Logo />
            </Link>
            <PageName className="flex-1 truncate text-[22px] leading-tight" />
            <UserMenu name={user.name} email={user.email} />
          </header>

          <main className="flex-1 overflow-auto px-4 pb-4 pt-2 md:px-10 md:pb-12 md:pt-8">
            <PageName className="mb-7 hidden text-[34px] leading-tight md:block" />
            {children}
          </main>

          <div className="flex-none md:hidden">
            <BarMiniPlayer activities={playerActivities} />
            <BottomNavigation />
          </div>
        </div>
      </div>
    </TimerProvider>
  );
}
