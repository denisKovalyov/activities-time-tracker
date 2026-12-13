import type { ReactNode } from 'react';
import {
  ArrowUpRight,
  CaretRight,
  EnvelopeSimple,
  ShieldCheck,
} from '@phosphor-icons/react';

import { Skeleton } from '@/ui/common/skeleton';
import { SettingsCard } from '@/ui/settings/settings-card';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils/common';

export type Support = { email: string; href: string };

const HELP_LINKS_CLASSES = cn(
  '-mx-5 -mb-5 flex flex-col divide-y border-t',
  'sm:-mx-7 sm:-mb-6',
);
const ROW_CLASSES = 'flex items-center gap-3 px-5 py-3.5 sm:px-7';
const LINK_ROW_CLASSES = cn(
  'group',
  ROW_CLASSES,
  'transition-colors hover:bg-active',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset',
  'focus-visible:ring-ring',
);
const LINK_ROW_LEADING_ICON_CLASSES = cn(
  'flex size-9 shrink-0 items-center justify-center rounded-full border',
  'bg-raised text-muted-foreground',
);
const LINK_ROW_TRAILING_ICON_CLASSES = cn(
  'shrink-0 text-muted-foreground transition-colors',
  'group-hover:text-foreground',
);

const LinkRow = ({
  href,
  title,
  hint,
  leadingIcon,
  trailingIcon,
  newTab,
}: {
  href: string;
  title: string;
  hint: string;
  leadingIcon: ReactNode;
  trailingIcon: ReactNode;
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
    <span className={LINK_ROW_TRAILING_ICON_CLASSES}>{trailingIcon}</span>
  </a>
);

const HELP_TEXT = {
  title: 'Need help?',
  description: 'Questions, bugs or ideas: write to us.',
};

export const HelpCard = ({ support }: { support: Support }) => (
  <SettingsCard {...HELP_TEXT} className="overflow-hidden">
    <div className={HELP_LINKS_CLASSES}>
      <LinkRow
        href={support.href}
        title="Email support"
        hint={support.email}
        leadingIcon={<EnvelopeSimple size={18} />}
        trailingIcon={<CaretRight size={18} />}
      />
      <LinkRow
        href={PUBLIC_ROUTES.privacyPolicy}
        title="Privacy policy"
        hint="What we store and how to delete it"
        leadingIcon={<ShieldCheck size={18} />}
        trailingIcon={<ArrowUpRight size={18} />}
        newTab
      />
    </div>
  </SettingsCard>
);

export const HelpCardSkeleton = () => (
  <SettingsCard {...HELP_TEXT} className="overflow-hidden">
    <div className={HELP_LINKS_CLASSES}>
      {[1, 2].map((row) => (
        <div key={row} className={ROW_CLASSES}>
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col">
            <Skeleton className="my-1 h-4 w-28" />
            <Skeleton className="my-[3px] h-3.5 w-48" />
          </div>
        </div>
      ))}
    </div>
  </SettingsCard>
);
