import {
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from 'react';

import { reorderActivities } from '@/lib/actions/activities';
import { requestFailed } from '@/lib/actions/utils/result';
import type { Activity } from '@/lib/types';
import { getMoves } from '@/ui/dashboard/activities-list/reorder';
import { toast } from '@/ui/hooks/use-toast';

// Time after a drop to grab a card again before the order is saved. @dnd-kit
// animates the drop for about 250 ms and the card can't be grabbed until it
// ends, so the delay includes that time.
export const SAVE_DELAY = 1000;

// Shows the new order right after a drop and saves it after SAVE_DELAY, so a
// card dropped by mistake can be grabbed again; `flush` saves at once.
// Dragging itself is shown by @dnd-kit.
export const useActivitiesOrder = <T extends Activity>(activities: T[]) => {
  const [savedList, setSavedList] = useOptimistic(activities);
  // Dropped, not sent to the server yet
  const [unsavedList, setUnsavedList] = useState<T[] | null>(null);
  const [isSaving, startTransition] = useTransition();
  const [lastMovedId, setLastMovedId] = useState<string | null>(null);
  const timeoutId = useRef<ReturnType<typeof setTimeout>>(undefined);
  const unsaved = useRef<T[] | null>(null);

  const activitiesList = unsavedList || savedList;

  const save = () => {
    clearTimeout(timeoutId.current);
    const reordered = unsaved.current;
    if (!reordered) return;
    unsaved.current = null;

    const moves = getMoves(
      activities.map(({ id }) => id),
      reordered.map(({ id }) => id),
    );

    startTransition(async () => {
      setSavedList(reordered);
      setUnsavedList(null);
      if (!moves.length) return;

      // Revalidates the activities, so the saved order comes back through the
      // `activities` param and replaces the optimistic one
      const result = await reorderActivities(moves).catch(() =>
        requestFailed("Activities order wasn't saved."),
      );
      if (!result.ok) toast({ title: result.message, variant: 'destructive' });
    });
  };

  // `save` with the latest server order, for the timeout and for leaving
  const latestSave = useRef(save);
  useEffect(() => {
    latestSave.current = save;
  });
  // Saves a waiting order when the dashboard is left
  useEffect(() => () => latestSave.current(), []);

  // While a card is dragged, the waiting order isn't saved
  const holdSave = () => clearTimeout(timeoutId.current);

  // Moves the activity at `from` to `to` and saves the order after SAVE_DELAY;
  // a card dropped in its place only starts the delay again
  const reorder = (from: number, to: number) => {
    if (from !== to) {
      const reordered = [...activitiesList];
      const [moved] = reordered.splice(from, 1);
      reordered.splice(to, 0, moved);

      unsaved.current = reordered;
      setUnsavedList(reordered);
      setLastMovedId(moved.id);
    }

    clearTimeout(timeoutId.current);
    if (unsaved.current) {
      timeoutId.current = setTimeout(() => latestSave.current(), SAVE_DELAY);
    }
  };

  return {
    activitiesList,
    isSaving,
    // The card whose drop is being saved
    savingId: isSaving ? lastMovedId : null,
    holdSave,
    reorder,
    flush: save,
  };
};
