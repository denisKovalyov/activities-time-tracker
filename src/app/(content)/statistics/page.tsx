import { PageTitle } from '@/ui/layout/page-title';
import { ActivitiesChart } from '@/ui/statistics/activities-chart';
import { DaysChart } from '@/ui/statistics/days-chart';
import { EmptyStatistics } from '@/ui/statistics/empty-statistics';
import {
  RunningTimerNote,
  STATISTICS_GRID_CLASSES,
  STATISTICS_TITLE_CLASSES,
} from '@/ui/statistics/statistics-card';
import { getActivityBars } from '@/ui/statistics/utils';
import { dbListActivities } from '@/lib/db/activities';
import { dbReadTimerAndStatistics } from '@/lib/db/time-entries';
import {
  type Day,
  addDays,
  formatDayRange,
  formatWeekday,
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

  const runningId = timer?.activityId || null;
  const live = { timer, totalsCountedAt: now.getTime() };

  const renderActivitiesChart = (
    title: string,
    dates: string,
    emptyText: string,
    totals: Record<string, number>,
    { withSeconds = false, compactLabels = false } = {},
  ) => (
    <ActivitiesChart
      title={title}
      dates={dates}
      emptyText={emptyText}
      items={getActivityBars(activities, totals, runningId)}
      withSeconds={withSeconds}
      compactLabels={compactLabels}
      {...live}
    />
  );

  const hasTime =
    !!timer ||
    Object.values(monthTotals).some((seconds) => seconds > 0) ||
    days.some(({ seconds }) => seconds > 0);

  if (!hasTime) {
    return (
      <>
        <PageTitle>Statistics</PageTitle>
        <EmptyStatistics hasActivities={activities.length > 0} />
      </>
    );
  }

  return (
    <>
      <div className={STATISTICS_TITLE_CLASSES}>
        <PageTitle className="md:mb-0">Statistics</PageTitle>
        {timer && <RunningTimerNote />}
      </div>
      <div className={STATISTICS_GRID_CLASSES}>
        {renderActivitiesChart(
          'Today',
          formatWeekday(today),
          'No time tracked today yet.',
          todayTotals,
          { withSeconds: true, compactLabels: true },
        )}
        <DaysChart days={days} today={today} {...live} />
        {renderActivitiesChart(
          'This week',
          formatDayRange(getWeekStart(today), today),
          'No time tracked this week yet.',
          weekTotals,
        )}
        {renderActivitiesChart(
          'This month',
          formatDayRange(getMonthStart(today), today),
          'No time tracked this month yet.',
          monthTotals,
        )}
      </div>
    </>
  );
}
