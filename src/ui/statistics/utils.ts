import type { Activity, TimeTotals } from '@/lib/types';

export type ActivityBar = {
  id: string;
  name: string;
  color: string;
  value: number;
};

export const MAX_BARS = 8;

// Activities with time in the period. The running one is kept even without
// time yet: the chart adds its live time.
export const getActivityBars = (
  activities: Activity[],
  totals: TimeTotals,
  runningId: string | null,
): ActivityBar[] =>
  activities
    .filter(({ id }) => (totals[id] || 0) > 0 || id === runningId)
    .map(({ id, name, color }) => ({
      id,
      name,
      color: `#${color}`,
      value: totals[id] || 0,
    }));

export const sumValues = (items: { value: number }[]) =>
  items.reduce((sum, { value }) => sum + value, 0);

// The longest first. If there are too many, the shortest are joined into
// `others`, which takes one of the bars' places; the running activity is
// never joined.
export const groupBars = (items: ActivityBar[], runningId: string | null) => {
  const sorted = items.toSorted((a, b) => b.value - a.value);
  if (sorted.length <= MAX_BARS) return { bars: sorted, others: null };

  const running = sorted.find(({ id }) => id === runningId);
  const rest = sorted.filter(({ id }) => id !== runningId);
  // Places for the shown bars: one of MAX_BARS goes to `others` and one to
  // the running activity
  const shownPlaces = MAX_BARS - 1 - (running ? 1 : 0);
  const shown = rest.slice(0, shownPlaces);
  const others = rest.slice(shownPlaces);

  return {
    bars: running
      ? [...shown, running].toSorted((a, b) => b.value - a.value)
      : shown,
    others: {
      names: others.map(({ name }) => name),
      value: sumValues(others),
    },
  };
};
