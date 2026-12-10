import { describe, expect, it } from 'vitest';

import type { Activity } from '@/lib/types';

import { type ActivityBar, getActivityBars, groupBars } from '../utils';

const items = (values: number[]): ActivityBar[] =>
  values.map((value, i) => ({
    id: `${i}`,
    name: `a${i}`,
    color: '#000000',
    value,
  }));
const ids = (bars: ActivityBar[]) => bars.map(({ id }) => id);

describe('getActivityBars', () => {
  const activities = ['1', '2', '3'].map(
    (id) => ({ id, name: `a${id}`, color: 'ABCDEF' }) as Activity,
  );

  it('keeps activities with time and the running one', () => {
    expect(getActivityBars(activities, { '1': 5 }, '3')).toEqual([
      { id: '1', name: 'a1', color: '#ABCDEF', value: 5 },
      { id: '3', name: 'a3', color: '#ABCDEF', value: 0 },
    ]);
  });
});

describe('groupBars', () => {
  it('sorts by time and keeps all bars when they fit', () => {
    const { bars, others } = groupBars(items([1, 3, 2]), null);
    expect(ids(bars)).toEqual(['1', '2', '0']);
    expect(others).toBeNull();
  });

  it('joins the shortest into "others" and keeps 8 places', () => {
    const { bars, others } = groupBars(
      items([9, 8, 7, 6, 5, 4, 3, 2, 1, 1]),
      null,
    );
    expect(bars).toHaveLength(7);
    expect(others).toEqual({ names: ['a7', 'a8', 'a9'], value: 4 });
  });

  it('never joins the running activity', () => {
    const { bars, others } = groupBars(
      items([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]),
      '9',
    );
    expect(ids(bars)).toEqual(['0', '1', '2', '3', '4', '5', '9']);
    expect(others).toEqual({ names: ['a6', 'a7', 'a8'], value: 6 });
  });
});
