import { ValueType } from 'recharts/types/component/DefaultTooltipContent';

import type { Activity, DayTotal, TimeTotals } from '@/lib/types';
import {
  type Day,
  formatReadableDate,
  getMonthStart,
  getWeekStart,
} from '@/lib/utils/day';
import { calculateTimeValues } from '@/ui/hooks/use-calculate-time-values';

export type Period = 'day' | 'week' | 'month' | 'last7days';

export type DataItem = {
  name: string;
  value: number;
  id?: string;
  fill?: string;
  aggregate?: boolean;
};

const MAX_BAR_ITEMS = 8;

// One bar per activity with time in the period
export const getActivitiesChartData = (
  activities: Activity[],
  totals: TimeTotals,
): DataItem[] =>
  activities
    .map(({ id, name, color }) => ({
      id,
      name,
      fill: `#${color}`,
      value: totals[id] ?? 0,
    }))
    .filter(({ value }) => value > 0);

// One bar per day, today first. The day is the id, so the chart can add
// live time to today's bar.
export const getDaysChartData = (days: DayTotal[]): DataItem[] =>
  days.toReversed().map(({ day, seconds }, i) => ({
    id: day,
    name: i === 0 ? 'Today' : i === 1 ? 'Yesterday' : formatReadableDate(day),
    value: seconds,
  }));

export const sumValues = (items: { value: number }[]) =>
  items.reduce((sum, { value }) => sum + value, 0);

export const formatTimeValue = (value?: ValueType) => {
  const timeSpent = calculateTimeValues(Number(value));
  return `${timeSpent[0]}:${timeSpent[1]}:${timeSpent[2]}`;
};

// The running activity goes first, even with no time yet; if there are too
// many bars, the smallest are joined into "Others"
export const getBars = (data: DataItem[], activeActivity: Activity | null) => {
  const activeBar: DataItem | null = activeActivity && {
    id: activeActivity.id,
    name: activeActivity.name,
    fill: `#${activeActivity.color}`,
    value: data.find(({ id }) => id === activeActivity.id)?.value ?? 0,
  };
  const rest = data.filter(({ id }) => id !== activeBar?.id);
  const limit = MAX_BAR_ITEMS - (activeBar ? 1 : 0);
  if (rest.length <= limit) {
    return { bars: activeBar ? [activeBar, ...rest] : rest, aggregated: [] };
  }

  // The smallest go into "Others", which takes one of the bars' places
  const smallest = rest
    .toSorted((a, b) => a.value - b.value)
    .slice(0, rest.length - limit + 1);
  const others: DataItem = {
    id: 'other-id',
    name: 'Others',
    aggregate: true,
    fill: 'hsl(var(--accent))',
    value: sumValues(smallest),
  };
  const kept = rest.filter((item) => !smallest.includes(item));

  return {
    bars: [...(activeBar ? [activeBar] : []), ...kept, others],
    aggregated: smallest.map(({ name }) => name),
  };
};

// Today, or the range from the start of the week or month to today
export const formatPeriodDates = (
  period: Period,
  today: Day,
  dateStyle: 'long' | 'medium',
) => {
  const todayStr = formatReadableDate(today, dateStyle);
  if (period !== 'week' && period !== 'month') return todayStr;

  const periodStart = (period === 'week' ? getWeekStart : getMonthStart)(today);
  return `${formatReadableDate(periodStart, dateStyle)} - ${todayStr}`;
};
