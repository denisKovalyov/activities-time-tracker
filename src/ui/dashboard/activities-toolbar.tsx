import { useEffect, useRef, useState } from 'react';
import { ArrowsDownUp, Check, Plus } from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import { Skeleton } from '@/ui/common/skeleton';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { cn } from '@/lib/utils/common';

const TOOLBAR_CLASSES = 'flex flex-wrap items-center gap-x-3 gap-y-1';
// Keeps Done in reach in a long grid; covers the main padding, so the cards
// scroll under it
const STICKY_CLASSES = cn(
  'sticky top-0 z-10 -mx-4 -my-2 bg-background px-4 py-2',
  'transition-shadow duration-200',
  'md:-mx-10 md:px-10',
);
// A line and a soft shadow while the cards scroll under it; shadows don't
// change the height, unlike a border
const STUCK_CLASSES =
  'shadow-[0_1px_0_hsl(var(--border)),0_10px_16px_-12px_rgb(0_0_0/0.45)]';
const HINT_CLASSES = cn(
  'min-w-0 flex-1 text-[17px] text-muted-foreground',
  'md:text-xl',
);

// Whether the sticky element has reached the top of the scrolling `main`
const useIsStuck = (enabled: boolean) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const element = ref.current;
    const container = element?.closest('main');
    if (!enabled || !element || !container) return;

    const update = () =>
      setIsStuck(
        container.scrollTop > 0 &&
          element.getBoundingClientRect().top <=
            container.getBoundingClientRect().top,
      );
    const frameId = requestAnimationFrame(update);
    container.addEventListener('scroll', update, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('scroll', update);
    };
  }, [enabled]);

  return { ref, isStuck: enabled && isStuck };
};

export const ActivitiesToolbar = ({
  count,
  reorderMode,
  isSaving,
  onDone,
}: {
  count: number;
  reorderMode: boolean;
  // The new order is being saved
  isSaving: boolean;
  // Saves an order that waits for SAVE_DELAY
  onDone: () => void;
}) => {
  const { setQueryParams, clearQueryParams } = useNavigation();

  const { ref, isStuck } = useIsStuck(reorderMode);

  const open = (param: string) => setQueryParams({ [param]: 'true' });

  return (
    <div
      ref={ref}
      className={cn(
        TOOLBAR_CLASSES,
        reorderMode && STICKY_CLASSES,
        isStuck && STUCK_CLASSES,
      )}
    >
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
          onClick={() => {
            onDone();
            clearQueryParams();
          }}
          disabled={isSaving}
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

export const ActivitiesToolbarSkeleton = () => (
  <div className={TOOLBAR_CLASSES}>
    <div className="flex min-w-0 flex-1 flex-col">
      <h2 className="text-[17px] md:text-xl">Activities</h2>
      <span className="text-[13px] text-muted-foreground sm:hidden">
        Tap an activity to edit it
      </span>
    </div>
    <Skeleton className="hidden h-10 w-28 rounded-full sm:block" />
    <Skeleton className="h-10 w-20 rounded-full sm:w-36" />
  </div>
);
