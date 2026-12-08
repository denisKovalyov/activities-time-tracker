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
    <div className="flex flex-wrap items-center gap-3">
      <h2 className="text-[17px] md:text-xl">Activities</h2>
      <span className="text-sm text-muted-foreground">{count}</span>
      <span className="flex-1" />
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
