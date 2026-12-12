'use client';

import { LoadingPage, Skeleton } from '@/ui/common/skeleton';
import { PageTitle } from '@/ui/layout/page-title';
import {
  DeleteAccountCardSkeleton,
  ProfileCardSkeleton,
} from '@/ui/settings/account';
import { HelpCardSkeleton } from '@/ui/settings/help-card';
import { ThemeCardSkeleton } from '@/ui/settings/theme-card';

export const SettingsSkeleton = () => (
  <LoadingPage className="max-w-[860px]">
    <PageTitle>Settings</PageTitle>
    <Skeleton className="h-11 w-48 rounded-full" />
    <div className="mt-6 flex flex-col gap-5">
      <ProfileCardSkeleton />
      <ThemeCardSkeleton />
      <HelpCardSkeleton />
      <DeleteAccountCardSkeleton />
    </div>
  </LoadingPage>
);
