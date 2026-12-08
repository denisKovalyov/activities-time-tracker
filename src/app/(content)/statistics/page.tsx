import { TimeChart } from '@/ui/statistics/time-chart';
import { PageTitle } from '@/ui/layout/page-title';
import {
  getActivitiesChartData,
  getDaysChartData,
} from '@/ui/statistics/utils';
import { dbListActivities } from '@/lib/db/activities';
import { dbReadTimerAndStatistics } from '@/lib/db/time-entries';
import {
  type Day,
  addDays,
  getMonthStart,
  getWeekStart,
  toDay,
} from '@/lib/utils/day';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { getUserTimeZone } from '@/app/(content)/next-api-helpers';

export default async function Statistics() {
  const [userId, timeZone] = await Promise.all([
    getUserId(),
    getUserTimeZone(),
  ]);
  const now = new Date();
  const today = toDay(now, timeZone);
  const since = (from: Day) => ({ from, to: today, timeZone, now });

  const [activities, { timer, days, todayTotals, weekTotals, monthTotals }] =
    await Promise.all([
      dbListActivities(userId),
      // The charts add live time of the running timer on top of the totals
      dbReadTimerAndStatistics(userId, {
        days: since(addDays(today, -6)),
        today: since(today),
        week: since(getWeekStart(today)),
        month: since(getMonthStart(today)),
      }),
    ]);

  const runningActivity =
    activities.find(({ id }) => id === timer?.activityId) ?? null;

  const charts = [
    { period: 'day', data: getActivitiesChartData(activities, todayTotals) },
    { period: 'last7days', data: getDaysChartData(days) },
    { period: 'week', data: getActivitiesChartData(activities, weekTotals) },
    { period: 'month', data: getActivitiesChartData(activities, monthTotals) },
  ] as const;

  return (
    <>
      <PageTitle>Statistics</PageTitle>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:gap-8 xl:h-full [&>div]:w-full [&>div]:sm:w-[calc(50%-0.5rem)] [&>div]:lg:w-[calc(50%-1rem)]">
        {charts.map(({ period, data }) => (
          <TimeChart
            key={period}
            period={period}
            data={data}
            timer={timer}
            totalsCountedAt={now.getTime()}
            runningActivity={runningActivity}
            today={today}
          />
        ))}
      </div>
    </>
  );
}
