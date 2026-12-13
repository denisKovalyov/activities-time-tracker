'use client';

import { LoadingPage } from '@/ui/common/skeleton';
import { usePagesData } from '@/ui/layout/pages-data';
import { PageTitle } from '@/ui/layout/page-title';
import { ActivitiesChartSkeleton } from '@/ui/statistics/activities-chart';
import { DaysChartSkeleton } from '@/ui/statistics/days-chart';
import { EmptyStatistics } from '@/ui/statistics/empty-statistics';
import {
  RunningTimerNote,
  STATISTICS_GRID_CLASSES,
  STATISTICS_TITLE_CLASSES,
} from '@/ui/statistics/statistics-card';
import { useTimer } from '@/ui/timer/timer-provider';

export const StatisticsSkeleton = () => {
  const { activeId } = useTimer();
  const { dashboardHasData, statisticsHasData } = usePagesData();

  if (!statisticsHasData && !activeId) {
    return (
      <LoadingPage>
        <PageTitle>Statistics</PageTitle>
        <EmptyStatistics hasActivities={dashboardHasData} loading />
      </LoadingPage>
    );
  }

  return (
    <LoadingPage>
      <div className={STATISTICS_TITLE_CLASSES}>
        <PageTitle className="md:mb-0">Statistics</PageTitle>
        {activeId && <RunningTimerNote />}
      </div>
      <div className={STATISTICS_GRID_CLASSES}>
        <ActivitiesChartSkeleton title="Today" rows={4} />
        <DaysChartSkeleton />
        <ActivitiesChartSkeleton title="This week" rows={6} />
        <ActivitiesChartSkeleton title="This month" rows={6} />
      </div>
    </LoadingPage>
  );
};
