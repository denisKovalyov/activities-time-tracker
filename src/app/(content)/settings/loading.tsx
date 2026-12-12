'use client';

// A Client Component: the class constants come from Client Components
import { LoadingPage, Skeleton } from '@/ui/common/skeleton';
import { PageTitle } from '@/ui/layout/page-title';
import { PROFILE_CARD } from '@/ui/settings/account';
import { SettingsCard, SettingsRow } from '@/ui/settings/settings-card';
import { ThemeCard } from '@/ui/settings/theme-card';

// The theme card needs no data, so it shows as is
export default function Loading() {
  return (
    <LoadingPage className="max-w-[860px]">
      <PageTitle>Settings</PageTitle>
      <Skeleton className="h-11 w-48 rounded-full" />
      <div className="mt-6 flex flex-col gap-5">
        <SettingsCard {...PROFILE_CARD}>
          <SettingsRow label="Name">
            <Skeleton className="h-11 max-w-xs" />
          </SettingsRow>
          <SettingsRow label="Email">
            <Skeleton className="my-2 h-4 w-56" />
          </SettingsRow>
          <SettingsRow label="Member since">
            <Skeleton className="my-1 h-4 w-32" />
          </SettingsRow>
        </SettingsCard>
        <ThemeCard />
      </div>
    </LoadingPage>
  );
}
