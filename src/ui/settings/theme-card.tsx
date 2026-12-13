'use client';

import { useTheme } from 'next-themes';

import { SegmentedControl } from '@/ui/common/segmented-control';
import { Skeleton } from '@/ui/common/skeleton';
import { SettingsCard } from '@/ui/settings/settings-card';
import { useIsHydrated } from '@/ui/hooks/use-is-hydrated';

type Theme = 'light' | 'dark' | 'system';

const THEMES: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

const APPEARANCE_TEXT = {
  title: 'Appearance',
  description: 'System follows the theme of your device.',
};

export const ThemeCard = () => {
  const { theme, setTheme } = useTheme();
  // The server doesn't know the theme saved in the browser
  const isHydrated = useIsHydrated();

  return (
    <SettingsCard {...APPEARANCE_TEXT}>
      <SegmentedControl
        label="Theme"
        options={THEMES}
        value={isHydrated ? (theme as Theme) : undefined}
        onChange={setTheme}
        className="self-start"
      />
    </SettingsCard>
  );
};

export const ThemeCardSkeleton = () => (
  <SettingsCard {...APPEARANCE_TEXT}>
    <Skeleton className="h-11 w-60 rounded-full" />
  </SettingsCard>
);
