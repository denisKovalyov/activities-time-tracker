import { describe, expect, it } from 'vitest';

import type { Activity } from '@/lib/types';

import { type DataItem, getBars } from '../utils';

const items = (values: number[]): DataItem[] =>
  values.map((value, i) => ({ id: `${i}`, name: `a${i}`, value }));
const ids = (bars: DataItem[]) => bars.map(({ id }) => id);
const activity = (id: string) =>
  ({ id, name: `a${id}`, color: '000000' }) as Activity;

describe('getBars', () => {
  it('keeps all bars when they fit', () => {
    const { bars, aggregated } = getBars(items([3, 2, 1]), null);
    expect(ids(bars)).toEqual(['0', '1', '2']);
    expect(aggregated).toEqual([]);
  });

  it('puts the running activity first, even without time', () => {
    expect(ids(getBars(items([3, 2]), activity('1')).bars)).toEqual(['1', '0']);
    expect(ids(getBars(items([3, 2]), activity('new')).bars)).toEqual([
      'new',
      '0',
      '1',
    ]);
  });

  it('joins the smallest into "Others" and keeps 8 bars', () => {
    const { bars, aggregated } = getBars(
      items([9, 8, 7, 6, 5, 4, 3, 2, 1, 1]),
      null,
    );
    expect(bars).toHaveLength(8);
    expect(bars.at(-1)).toMatchObject({ name: 'Others', value: 4 });
    expect(aggregated).toEqual(['a8', 'a9', 'a7']);
  });
});
