'use client';

import { RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts';
import { useResizeObserver } from 'usehooks-ts';
import { PresentationChart } from '@phosphor-icons/react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/ui/common/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  CustomLabelRightInside,
} from '@/ui/common/chart';
import type { Day } from '@/lib/utils/day';
import { EmptyState } from '@/ui/common/empty-state';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useLiveSeconds } from '@/ui/timer/use-live-seconds';
import type { Activity, RunningTimer } from '@/lib/types';
import {
  type DataItem,
  type Period,
  formatPeriodDates,
  formatTimeValue,
  getBars,
  sumValues,
} from '@/ui/statistics/utils';

const LABEL_OFFSET = 20;
const LABEL_FONT_SIZE = 14;
const CHART_MOBILE_WIDTH = 320;
const ANIMATION_DURATION = 400;

const chartConfig = {
  value: {
    label: 'Time Spent',
    // Default color
    color: 'hsl(var(--primary))',
  },
  label: {
    color: 'hsl(var(--background))',
  },
} satisfies ChartConfig;

const TEXT_MAP: Record<Period, { title: string; footer: string }> = {
  day: { title: 'Today', footer: 'today' },
  week: { title: 'This Week', footer: 'this week' },
  month: { title: 'This Month', footer: 'this month' },
  last7days: {
    title: 'Total Over the Last 7 Days',
    footer: 'over the last 7 days',
  },
};

type TimeChartProps = {
  data: DataItem[];
  period: Period;
  // Live time of `timer` after `totalsCountedAt` is added to the data
  timer: RunningTimer | null;
  totalsCountedAt: number;
  // The activity of `timer`
  runningActivity: Activity | null;
  today: Day;
};

export function TimeChart({
  data,
  period,
  timer,
  totalsCountedAt,
  runningActivity,
  today,
}: TimeChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { width = 0 } = useResizeObserver({
    ref: ref as RefObject<HTMLDivElement>,
  });
  const liveSeconds = useLiveSeconds(timer, totalsCountedAt);
  // Animate only the first render, before live time starts changing the data
  const [isAnimationDone, setIsAnimationDone] = useState(false);
  useEffect(() => {
    const timeoutId = setTimeout(
      () => setIsAnimationDone(true),
      ANIMATION_DURATION,
    );
    return () => clearTimeout(timeoutId);
  }, []);

  const isDaysChart = period === 'last7days';
  const activeActivity = isDaysChart ? null : runningActivity;

  const { bars, aggregated } = useMemo(
    () => getBars(data, activeActivity),
    [data, activeActivity],
  );

  // The bar that grows while the timer runs: today's or the running activity's
  const liveBarId = isDaysChart ? data[0]?.id : activeActivity?.id;
  const chartData = useMemo(
    () =>
      bars.map((bar) =>
        bar.id === liveBarId && isAnimationDone
          ? { ...bar, value: bar.value + liveSeconds }
          : bar,
      ),
    [bars, liveBarId, liveSeconds, isAnimationDone],
  );

  const isDesktop = width > CHART_MOBILE_WIDTH;
  const labelFontSize = isDesktop ? LABEL_FONT_SIZE : 12;
  const hasValues =
    chartData.some(({ value }) => value > 0) ||
    (!!liveBarId && liveSeconds > 0);
  const maxLabelLength = chartData.reduce(
    (acc, { name }) => (name.length > acc ? name.length : acc),
    0,
  );

  const timeValues = useCalculateTimeValues(sumValues(data) + liveSeconds);
  const title = TEXT_MAP[period].title;
  const footer = hasValues
    ? `Total time spent ${TEXT_MAP[period].footer} ${timeValues[0]}:${timeValues[1]}:${timeValues[2]}`
    : 'No data';

  const dateStr = formatPeriodDates(
    period,
    today,
    isDesktop ? 'long' : 'medium',
  );

  const approximateLabelWidth =
    maxLabelLength * (LABEL_FONT_SIZE * 0.5) + LABEL_OFFSET;

  const formatLabel = ({ name, aggregate }: DataItem) =>
    aggregate ? aggregated.join(', ') : name;

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{dateStr}</CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <ChartContainer ref={ref} config={chartConfig}>
          {hasValues ? (
            <BarChart
              accessibilityLayer
              data={chartData}
              layout="vertical"
              margin={{
                right: approximateLabelWidth,
              }}
            >
              <YAxis
                dataKey="name"
                type="category"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                hide
              />
              <XAxis
                dataKey="value"
                type="number"
                domain={[0, 'dataMax']}
                allowDataOverflow
                hide
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent<DataItem>
                    indicator="line"
                    labelFormatter={formatLabel}
                    valueFormatter={formatTimeValue}
                  />
                }
              />
              <Bar
                dataKey="value"
                layout="vertical"
                fill="var(--color-value)"
                radius={4}
                minPointSize={2}
                isAnimationActive={!isAnimationDone}
                animationDuration={ANIMATION_DURATION}
              >
                <LabelList
                  dataKey="name"
                  position="right"
                  offset={8}
                  fontSize={labelFontSize}
                  width={approximateLabelWidth}
                  className="fill-accent"
                />
                <LabelList
                  dataKey="value"
                  offset={8}
                  content={
                    <CustomLabelRightInside
                      className="fill-[--color-label]"
                      fontSize={labelFontSize}
                      formatter={formatTimeValue}
                    />
                  }
                />
              </Bar>
            </BarChart>
          ) : (
            <EmptyState
              icon={PresentationChart}
              text="You haven't tracked any activities yet"
            />
          )}
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm font-semibold leading-none text-muted-foreground">
        {footer}
      </CardFooter>
    </Card>
  );
}
