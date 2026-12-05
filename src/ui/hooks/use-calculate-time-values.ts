import { useMemo } from 'react';

import { padWithZero } from '@/lib/utils/ui';

export const calculateTimeValues = (exactSeconds: number) => {
  const seconds = Math.floor(exactSeconds);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return [hours, minutes, seconds - hours * 3600 - minutes * 60].map(
    padWithZero,
  );
};

export const useCalculateTimeValues = (seconds: number) =>
  useMemo(() => calculateTimeValues(seconds), [seconds]);
