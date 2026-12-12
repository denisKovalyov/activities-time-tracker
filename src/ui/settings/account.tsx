'use client';

import { Fragment, useState, useTransition } from 'react';

import { Button } from '@/ui/common/button';
import { Skeleton } from '@/ui/common/skeleton';
import { DeleteAccountDialog } from '@/ui/settings/delete-account-dialog';
import { NameForm } from '@/ui/settings/name-form';
import { ThemeCard } from '@/ui/settings/theme-card';
import { SettingsCard, SettingsRow } from '@/ui/settings/settings-card';
import { HelpCard, type Support } from '@/ui/settings/help-card';
import { toast } from '@/ui/hooks/use-toast';
import { resendVerificationEmail } from '@/lib/actions/settings';
import { requestFailed } from '@/lib/actions/utils/result';
import { type Day, formatReadableDate } from '@/lib/utils/day';
import { cn } from '@/lib/utils/common';
import type { User } from '@/lib/types';

export type AccountDetails = Pick<User, 'name' | 'email'> & {
  hasPassword: boolean;
  createdDay: Day;
  isVerified: boolean;
};

const VERIFIED_BADGE_CLASSES = cn(
  'inline-flex items-center rounded-full bg-success/10 px-2.5 py-0.5',
  'text-sm font-bold text-success',
);
const DANGER_BUTTON_CLASSES = cn(
  'border-destructive bg-destructive/10 text-destructive',
  'hover:bg-destructive/20 hover:text-destructive',
);

// Lets a long address wrap before "@", not in the middle of a word
const EmailText = ({ email }: { email: string }) => (
  <span className="mr-2.5 [overflow-wrap:anywhere]">
    {email.split(/(?=@)/).map((part, index) => (
      <Fragment key={index}>
        {index > 0 && <wbr />}
        {part}
      </Fragment>
    ))}
  </span>
);

// Both formats are rendered and CSS shows one, so the server and the client
// render the same HTML
const ReadableDay = ({ day }: { day: Day }) => (
  <>
    <span className="sm:hidden">{formatReadableDate(day)}</span>
    <span className="hidden sm:inline">{formatReadableDate(day, 'long')}</span>
  </>
);

const SendVerificationButton = () => {
  const [isPending, startTransition] = useTransition();

  const handleClick = () =>
    startTransition(async () => {
      const result = await resendVerificationEmail().catch(() =>
        requestFailed(),
      );
      toast(
        result.ok
          ? { title: 'Verification email sent!', variant: 'success' }
          : { title: result.message, variant: 'destructive' },
      );
    });

  return (
    <Button
      variant="outline"
      size="sm"
      className="text-sm"
      loading={isPending}
      onClick={handleClick}
    >
      Verify email
    </Button>
  );
};

const DELETE_ACCOUNT_TEXT = {
  title: 'Delete account',
  description:
    "Removes your activities and all tracked time. This can't be undone.",
};

const PROFILE_TEXT = {
  title: 'Profile',
  description: 'Your name shows in the menu and in emails.',
};

const ProfileCard = ({ account }: { account: AccountDetails }) => (
  <SettingsCard {...PROFILE_TEXT}>
    <NameForm name={account.name} />
    <SettingsRow label="Email">
      <span className="leading-8">
        <EmailText email={account.email} />
        {account.isVerified ? (
          <span className={VERIFIED_BADGE_CLASSES}>Verified</span>
        ) : (
          <SendVerificationButton />
        )}
      </span>
    </SettingsRow>
    <SettingsRow label="Member since">
      <ReadableDay day={account.createdDay} />
    </SettingsRow>
  </SettingsCard>
);

export const ProfileCardSkeleton = () => (
  <SettingsCard {...PROFILE_TEXT}>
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
);

export const DeleteAccountCardSkeleton = () => (
  <SettingsCard
    {...DELETE_ACCOUNT_TEXT}
    aside={<Skeleton className="h-10 w-36 rounded-full" />}
  />
);

export const Account = ({
  account,
  support,
}: {
  account: AccountDetails;
  support: Support;
}) => {
  const [showDeletionDialog, setShowDeletionDialog] = useState(false);

  const handleDialogOpenClose = () => setShowDeletionDialog((state) => !state);

  return (
    <div className="flex flex-col gap-5">
      <ProfileCard account={account} />
      <ThemeCard />
      <HelpCard support={support} />
      <SettingsCard
        {...DELETE_ACCOUNT_TEXT}
        aside={
          <Button
            variant="outline"
            className={DANGER_BUTTON_CLASSES}
            onClick={handleDialogOpenClose}
          >
            Delete account
          </Button>
        }
      />

      <DeleteAccountDialog
        show={showDeletionDialog}
        onOpenChange={handleDialogOpenClose}
      />
    </div>
  );
};
