import { Fragment, type ReactNode, useState, useTransition } from 'react';
import {
  ArrowUpRight,
  CaretRight,
  EnvelopeSimple,
  ShieldCheck,
} from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import { DeleteAccountDialog } from '@/ui/settings/delete-account-dialog';
import { NameForm } from '@/ui/settings/name-form';
import { ThemeCard } from '@/ui/settings/theme-card';
import { SettingsCard, SettingsRow } from '@/ui/settings/settings-card';
import { toast } from '@/ui/hooks/use-toast';
import { resendVerificationEmail } from '@/lib/actions/settings';
import { requestFailed } from '@/lib/actions/utils/result';
import { type Day, formatReadableDate } from '@/lib/utils/day';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils/common';
import type { User } from '@/lib/types';

export type AccountDetails = Pick<User, 'name' | 'email'> & {
  hasPassword: boolean;
  createdDay: Day;
  verifiedDay: Day | null;
};

export type Support = { email: string; href: string };

const VERIFIED_CLASSES = cn(
  'inline-flex items-center rounded-full bg-success/10 px-2.5 py-0.5',
  'align-middle text-[13px] font-bold text-success',
);
const LINK_ROW_CLASSES = cn(
  'group flex items-center gap-3 px-5 py-3.5 sm:px-7',
  'transition-colors hover:bg-active',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset',
  'focus-visible:ring-ring',
);
const LINK_ROW_ICON_CLASSES = cn(
  'shrink-0 text-muted-foreground transition-colors',
  'group-hover:text-foreground',
);
const LINK_ROW_LEADING_ICON_CLASSES = cn(
  'flex size-9 shrink-0 items-center justify-center rounded-full border',
  'bg-raised text-muted-foreground',
);
const HELP_LINKS_CLASSES = cn(
  '-mx-5 -mb-5 flex flex-col divide-y border-t',
  'sm:-mx-7 sm:-mb-6',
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
      className="align-middle"
      loading={isPending}
      onClick={handleClick}
    >
      Verify email
    </Button>
  );
};

const ProfileCard = ({ account }: { account: AccountDetails }) => (
  <SettingsCard
    title="Profile"
    description="Your name shows in the menu and in emails."
  >
    <NameForm name={account.name} />
    <SettingsRow label="Email">
      <span className="leading-8">
        <EmailText email={account.email} />
        {account.verifiedDay ? (
          <span className={VERIFIED_CLASSES}>Verified</span>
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

const LinkRow = ({
  href,
  title,
  hint,
  leadingIcon,
  icon,
  newTab,
}: {
  href: string;
  title: string;
  hint: string;
  leadingIcon: ReactNode;
  icon: ReactNode;
  newTab?: boolean;
}) => (
  <a
    href={href}
    target={newTab ? '_blank' : undefined}
    className={LINK_ROW_CLASSES}
  >
    <span className={LINK_ROW_LEADING_ICON_CLASSES}>{leadingIcon}</span>
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="font-bold">{title}</span>
      <span className="break-all text-sm text-muted-foreground">{hint}</span>
    </span>
    <span className={LINK_ROW_ICON_CLASSES}>{icon}</span>
  </a>
);

const HelpCard = ({ support }: { support: Support }) => (
  <SettingsCard
    title="Need help?"
    description="Questions, bugs or ideas: write to us."
    className="overflow-hidden"
  >
    <div className={HELP_LINKS_CLASSES}>
      <LinkRow
        href={support.href}
        title="Email support"
        hint={support.email}
        leadingIcon={<EnvelopeSimple size={18} />}
        icon={<CaretRight size={18} />}
      />
      <LinkRow
        href={PUBLIC_ROUTES.privacyPolicy}
        title="Privacy policy"
        hint="What we store and how to delete it"
        leadingIcon={<ShieldCheck size={18} />}
        icon={<ArrowUpRight size={18} />}
        newTab
      />
    </div>
  </SettingsCard>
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
        title="Delete account"
        description="Removes your activities and all tracked time. This can't be undone."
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
