'use client';

import { ArrowsDownUp, Check, Plus } from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import { useNavigation } from '@/ui/hooks/use-navigation';

export const ActivitiesToolbar = ({
  count,
  reorderMode,
}: {
  count: number;
  reorderMode: boolean;
}) => {
  const { router, pathname, stringifyQueryParams } = useNavigation();

  const open = (param: string) =>
    router.push(`${pathname}?${stringifyQueryParams({ [param]: 'true' })}`);
  // The order is already saved on every drop (see useActivitiesOrder)
  const finishReordering = () => router.push(pathname);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {reorderMode ? (
        <p className="min-w-0 flex-1 text-[17px] text-muted-foreground md:text-xl">
          Drag to reorder
        </p>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-[17px] md:text-xl">Activities</h2>
          <span className="text-[13px] text-muted-foreground sm:hidden">
            Tap an activity to edit it
          </span>
        </div>
      )}
      {reorderMode ? (
        <Button onClick={finishReordering}>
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
