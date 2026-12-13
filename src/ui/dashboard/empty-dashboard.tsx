import { useState, useTransition } from 'react';
import { Plus } from '@phosphor-icons/react';

import { ActivityTile } from '@/ui/common/activity-tile';
import { Button } from '@/ui/common/button';
import { Logo } from '@/ui/common/logo';
import { Spinner } from '@/ui/common/spinner';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { toast } from '@/ui/hooks/use-toast';
import { createActivity } from '@/lib/actions/activities';
import { requestFailed } from '@/lib/actions/utils/result';
import { getActivityColorVars } from '@/lib/utils/activity-color';
import { cn } from '@/lib/utils/common';

const CARD_CLASSES = cn(
  'flex flex-col items-start gap-5 rounded-card border bg-card p-6',
  'md:p-10',
);
const TEXT_CLASSES = cn(
  'text-base leading-relaxed text-muted-foreground',
  'md:text-[17px]',
);
const STARTER_CLASSES = cn(
  'inline-flex min-h-12 items-center gap-2.5 rounded-full border bg-raised',
  'py-1.5 pl-1.5 pr-4 text-[15px] font-bold transition-colors',
  'hover:bg-active focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
  'aria-busy:opacity-100',
);
const SPINNER_CLASSES =
  'flex h-9 w-9 items-center justify-center p-2 text-primary';

const STARTERS = [
  { name: 'Deep work', icon: 'Briefcase', color: 'EF5B3A' },
  { name: 'Reading', icon: 'BookOpen', color: '8FC1D4' },
  { name: 'Workout', icon: 'Barbell', color: 'F2A3B3' },
  { name: 'Learning', icon: 'Pen', color: 'B7A6E8' },
].map((starter) => ({
  ...starter,
  colorVars: getActivityColorVars(starter.color),
}));

// Disabled while the page loads
export const EmptyDashboard = ({ disabled }: { disabled?: boolean }) => {
  const { setQueryParams } = useNavigation();
  const openNewActivityDialog = () => setQueryParams({ addActivity: 'true' });
  const [isPending, startTransition] = useTransition();
  const [creatingName, setCreatingName] = useState<string | null>(null);

  const create = ({ name, icon, color }: (typeof STARTERS)[number]) => {
    setCreatingName(name);
    startTransition(async () => {
      const result = await createActivity({ name, icon, color }).catch(() =>
        requestFailed(),
      );
      if (!result.ok) toast({ title: result.message, variant: 'destructive' });
    });
  };

  return (
    <section className={CARD_CLASSES}>
      <span className="h-16 w-16 text-muted-foreground">
        <Logo className="text-muted-foreground" />
      </span>
      <div className="flex max-w-xl flex-col gap-2">
        <h2 className="text-2xl leading-tight md:text-[28px]">
          Create your first activity
        </h2>
        <p className={TEXT_CLASSES}>
          Name something you spend time on, then press play on it. You can add
          more any time.
        </p>
      </div>
      <Button size="lg" disabled={disabled} onClick={openNewActivityDialog}>
        <Plus weight="bold" size={16} />
        New activity
      </Button>
      <div className="flex flex-col gap-3 pt-2">
        <span className="text-sm text-muted-foreground">
          Or start with one of these:
        </span>
        <div className="flex flex-wrap gap-2.5">
          {STARTERS.map((starter) => (
            <button
              key={starter.name}
              type="button"
              disabled={disabled || isPending}
              aria-busy={creatingName === starter.name && isPending}
              className={STARTER_CLASSES}
              onClick={() => create(starter)}
            >
              {creatingName === starter.name && isPending ? (
                <span className={SPINNER_CLASSES}>
                  <Spinner />
                </span>
              ) : (
                <ActivityTile
                  icon={starter.icon}
                  colorVars={starter.colorVars}
                  iconSize={20}
                  className="h-9 w-9 rounded-full"
                />
              )}
              {starter.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
