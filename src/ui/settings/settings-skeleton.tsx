import { LoadingPage, Skeleton } from '@/ui/common/skeleton';
import { PageTitle } from '@/ui/layout/page-title';
import { ProfileCardSkeleton } from '@/ui/settings/account';
import { ThemeCard } from '@/ui/settings/theme-card';

// The theme card needs no data, so it shows as is
export const SettingsSkeleton = () => (
  <LoadingPage className="max-w-[860px]">
    <PageTitle>Settings</PageTitle>
    <Skeleton className="h-11 w-48 rounded-full" />
    <div className="mt-6 flex flex-col gap-5">
      <ProfileCardSkeleton />
      <ThemeCard />
    </div>
  </LoadingPage>
);
