import Link from 'next/link';
import { Plus } from '@phosphor-icons/react/dist/ssr';

import { buttonVariants } from '@/ui/common/button';
import { Logo } from '@/ui/common/logo';
import { PROTECTED_ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils/common';

const CARD_CLASSES = cn(
  'flex flex-col items-start gap-5 rounded-card border bg-card p-6',
  'md:p-10',
);
const TEXT_CLASSES = cn(
  'text-base leading-relaxed text-muted-foreground',
  'md:text-[17px]',
);

// Without activities, the button opens the new activity dialog on the
// dashboard. Disabled while the page loads.
export const EmptyStatistics = ({
  hasActivities,
  disabled,
}: {
  hasActivities: boolean;
  disabled?: boolean;
}) => (
  <section className={CARD_CLASSES}>
    <span className="h-16 w-16 text-muted-foreground">
      <Logo className="text-muted-foreground" />
    </span>
    <div className="flex max-w-xl flex-col gap-2">
      <h2 className="text-2xl leading-tight md:text-[28px]">
        No time tracked yet
      </h2>
      <p className={TEXT_CLASSES}>
        {hasActivities
          ? 'Start a timer on the dashboard, and your time for today, the week and the month shows up here.'
          : 'Create an activity and start its timer, and your time for today, the week and the month shows up here.'}
      </p>
    </div>
    <Link
      href={
        hasActivities
          ? PROTECTED_ROUTES.dashboard
          : `${PROTECTED_ROUTES.dashboard}?addActivity=true`
      }
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : undefined}
      className={cn(
        buttonVariants({ size: 'lg' }),
        disabled && 'pointer-events-none opacity-50',
      )}
    >
      {hasActivities ? (
        'Go to the dashboard'
      ) : (
        <>
          <Plus weight="bold" size={16} />
          Create your first activity
        </>
      )}
    </Link>
  </section>
);
