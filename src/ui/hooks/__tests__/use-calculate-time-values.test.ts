import { describe, expect, it } from 'vitest';

import { calculateTimeValues } from '../use-calculate-time-values';

describe('calculateTimeValues', () => {
  it('splits seconds into hours, minutes and seconds', () => {
    expect(calculateTimeValues(3 * 3600 + 25 * 60 + 7)).toEqual([
      '03',
      '25',
      '07',
    ]);
  });

  it('rounds fractions of a second down', () => {
    expect(calculateTimeValues(59.99)).toEqual(['00', '00', '59']);
  });
});
