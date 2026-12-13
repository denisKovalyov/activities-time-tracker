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

// The waiting order with the current activities: without deleted ones, with
// new ones at the end, each with its fresh data (e.g. a new name)
const withCurrent = <T extends Activity>(waiting: T[], current: T[]) => {
  const byId = new Map(current.map((activity) => [activity.id, activity]));
  const kept = waiting.flatMap(({ id }) => byId.get(id) || []);
  const keptIds = new Set(kept.map(({ id }) => id));
  return [...kept, ...current.filter(({ id }) => !keptIds.has(id))];
};

export const useActivitiesOrder = <T extends Activity>(activities: T[]) => {
  const [savedList, setSavedList] = useOptimistic(activities);
  // Dropped, not sent to the server yet
  const [unsavedList, setUnsavedList] = useState<T[] | null>(null);
  const [isSaving, startTransition] = useTransition();
  const [lastMovedId, setLastMovedId] = useState<string | null>(null);
  const timeoutId = useRef<ReturnType<typeof setTimeout>>(undefined);
  const unsaved = useRef<T[] | null>(null);

  const activitiesList = unsavedList
    ? withCurrent(unsavedList, activities)
    : savedList;

  const save = () => {
    clearTimeout(timeoutId.current);
    if (!unsaved.current) return;
    // Activities may have been added or deleted meanwhile, e.g. in another tab
    const reordered = withCurrent(unsaved.current, activities);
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

  // The timeout and the cleanup run `save` later, when `activities` may have
  // changed, so they take it from here
  const latestSave = useRef(save);
  useEffect(() => {
    latestSave.current = save;
  });
  // Saves the waiting order when the user goes to another page, hides the tab
  // or closes it. A closed page may cut the request off.
  useEffect(() => {
    const saveNow = () => latestSave.current();
    const saveIfHidden = () => {
      if (document.visibilityState === 'hidden') saveNow();
    };
    document.addEventListener('visibilitychange', saveIfHidden);
    window.addEventListener('pagehide', saveNow);

    return () => {
      document.removeEventListener('visibilitychange', saveIfHidden);
      window.removeEventListener('pagehide', saveNow);
      saveNow();
    };
  }, []);

  // While a card is dragged, the waiting order isn't saved
  const holdSave = () => clearTimeout(timeoutId.current);

  // Moves the activity at `from` to `to` and restarts the save delay that
  // holdSave paused. Also when the card is dropped in its place, as an order
  // from an earlier drop may still be waiting.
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
