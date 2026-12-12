import { ArrowsDownUp, Check, Plus } from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { cn } from '@/lib/utils/common';

export const ACTIVITIES_TOOLBAR_CLASSES =
  'flex flex-wrap items-center gap-x-3 gap-y-1';
const HINT_CLASSES = cn(
  'min-w-0 flex-1 text-[17px] text-muted-foreground',
  'md:text-xl',
);

export const ActivitiesToolbar = ({
  count,
  reorderMode,
}: {
  count: number;
  reorderMode: boolean;
}) => {
  const { setQueryParams, clearQueryParams } = useNavigation();

  const open = (param: string) => setQueryParams({ [param]: 'true' });

  return (
    <div className={ACTIVITIES_TOOLBAR_CLASSES}>
      {reorderMode ? (
        <p className={HINT_CLASSES}>Drag to reorder</p>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-[17px] md:text-xl">Activities</h2>
          <span className="text-[13px] text-muted-foreground sm:hidden">
            Tap an activity to edit it
          </span>
        </div>
      )}
      {reorderMode ? (
        <Button
          // The order is already saved on every drop (see useActivitiesOrder),
          // so this only closes the reorder mode
          onClick={clearQueryParams}
        >
          <Check weight="bold" size={16} />
          Done
        </Button>
      ) : (
        <>
          {count > 1 && (
            <Button
              variant="outline"
              className="hidden sm:inline-flex"
              onClick={() => open('reorder')}
            >
              <ArrowsDownUp size={16} />
              Reorder
            </Button>
          )}
          <Button onClick={() => open('addActivity')}>
            <Plus weight="bold" size={16} />
            <span className="sm:hidden">New</span>
            <span className="hidden sm:inline">New activity</span>
          </Button>
        </>
      )}
    </div>
  );
};
