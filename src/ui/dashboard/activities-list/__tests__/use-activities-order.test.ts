// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { reorderActivities } from '@/lib/actions/activities';
import type { ActionResult } from '@/lib/actions/utils/result';
import type { Activity } from '@/lib/types';
import { SAVE_DELAY, useActivitiesOrder } from '../use-activities-order';

const toast = vi.hoisted(() => vi.fn());

vi.mock('@/lib/actions/activities', () => ({ reorderActivities: vi.fn() }));
vi.mock('@/ui/hooks/use-toast', () => ({ toast }));

const activity = (id: string) => ({ id, name: id }) as Activity;
const list = (ids: string) => ids.split('').map(activity);
const ids = (activities: Activity[]) => activities.map(({ id }) => id).join('');

// A save that finishes when the test says so
const deferSave = () => {
  let finish!: (result: ActionResult) => void;
  let fail!: (error: Error) => void;
  vi.mocked(reorderActivities).mockReturnValue(
    new Promise((resolve, reject) => {
      finish = resolve;
      fail = reject;
    }),
  );
  return {
    finish: (result: ActionResult) => act(async () => finish(result)),
    fail: (error: Error) => act(async () => fail(error)),
  };
};

const render = (activities = list('abc')) =>
  renderHook(({ activities }) => useActivitiesOrder(activities), {
    initialProps: { activities },
  });

const drop = (
  result: ReturnType<typeof render>['result'],
  from: number,
  to: number,
) => act(() => result.current.reorder(from, to));

const wait = (ms: number) =>
  act(async () => {
    vi.advanceTimersByTime(ms);
  });

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  vi.mocked(reorderActivities).mockReset();
  toast.mockReset();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('useActivitiesOrder', () => {
  it('shows the new order at once and saves it after a pause', async () => {
    const save = deferSave();
    const { result, rerender } = render();

    drop(result, 2, 0);
    expect(ids(result.current.activitiesList)).toBe('cab');
    expect(reorderActivities).not.toHaveBeenCalled();

    await wait(SAVE_DELAY);
    expect(reorderActivities).toHaveBeenCalledWith([
      { id: 'c', previousId: null },
    ]);
    expect(result.current.isSaving).toBe(true);
    expect(result.current.savingId).toBe('c');

    // The order the server rendered after the save
    rerender({ activities: list('cab') });
    await save.finish({ ok: true, data: undefined });

    expect(ids(result.current.activitiesList)).toBe('cab');
    expect(result.current.isSaving).toBe(false);
    expect(result.current.savingId).toBeNull();
    expect(toast).not.toHaveBeenCalled();
  });

  it('saves only the last order when a card is dropped again', async () => {
    const save = deferSave();
    const { result } = render();

    drop(result, 2, 0);
    await wait(SAVE_DELAY / 2);
    drop(result, 0, 1);
    await wait(SAVE_DELAY);

    expect(ids(result.current.activitiesList)).toBe('acb');
    expect(reorderActivities).toHaveBeenCalledTimes(1);
    expect(reorderActivities).toHaveBeenCalledWith([
      { id: 'b', previousId: 'c' },
    ]);
    await save.finish({ ok: true, data: undefined });
  });

  it("doesn't save while a card is dragged again", async () => {
    const save = deferSave();
    const { result } = render();

    drop(result, 2, 0);
    await wait(SAVE_DELAY / 2);
    act(() => result.current.holdSave());
    await wait(SAVE_DELAY * 2);
    expect(reorderActivities).not.toHaveBeenCalled();

    // Dropped back where it was picked up
    drop(result, 0, 0);
    await wait(SAVE_DELAY);
    expect(reorderActivities).toHaveBeenCalledTimes(1);
    await save.finish({ ok: true, data: undefined });
  });

  it('saves at once on flush', async () => {
    const save = deferSave();
    const { result } = render();

    drop(result, 2, 0);
    act(() => result.current.flush());

    expect(reorderActivities).toHaveBeenCalledTimes(1);
    await save.finish({ ok: true, data: undefined });
  });

  it('saves a waiting order when the dashboard is left', async () => {
    const save = deferSave();
    const { result, unmount } = render();

    drop(result, 2, 0);
    unmount();

    expect(reorderActivities).toHaveBeenCalledTimes(1);
    // React waits for all pending actions before it ends later ones
    await save.finish({ ok: true, data: undefined });
  });

  it('saves when the tab is hidden', async () => {
    const save = deferSave();
    const { result } = render();

    drop(result, 2, 0);
    const visibility = vi
      .spyOn(document, 'visibilityState', 'get')
      .mockReturnValue('hidden');
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });

    expect(reorderActivities).toHaveBeenCalledTimes(1);
    visibility.mockRestore();
    await save.finish({ ok: true, data: undefined });
  });

  it('leaves out activities deleted before the save', async () => {
    const save = deferSave();
    const { result, rerender } = render();

    drop(result, 2, 0);
    // E.g. "b" was deleted in another tab
    rerender({ activities: list('ac') });
    expect(ids(result.current.activitiesList)).toBe('ca');
    await wait(SAVE_DELAY);

    expect(reorderActivities).toHaveBeenCalledWith([
      { id: 'a', previousId: 'c' },
    ]);
    await save.finish({ ok: true, data: undefined });
  });

  it('shows activities added before the save at the end', async () => {
    const save = deferSave();
    const { result, rerender } = render();

    drop(result, 2, 0);
    // E.g. "d" was added in another tab
    rerender({ activities: list('abcd') });
    expect(ids(result.current.activitiesList)).toBe('cabd');

    await wait(SAVE_DELAY);
    expect(reorderActivities).toHaveBeenCalledWith([
      { id: 'c', previousId: null },
    ]);
    await save.finish({ ok: true, data: undefined });
  });

  it('keeps the new order when old data comes during the save', async () => {
    const save = deferSave();
    const { result, rerender } = render();

    drop(result, 2, 0);
    await wait(SAVE_DELAY);
    // E.g. a refresh when the tab got focus, rendered before the save
    rerender({ activities: list('abc') });

    expect(ids(result.current.activitiesList)).toBe('cab');
    await save.finish({ ok: true, data: undefined });
  });

  it('shows the error and the order from the server when saving fails', async () => {
    const save = deferSave();
    const { result } = render();

    drop(result, 2, 0);
    await wait(SAVE_DELAY);
    await save.finish({ ok: false, message: 'Activity not found.' });

    expect(ids(result.current.activitiesList)).toBe('abc');
    expect(result.current.isSaving).toBe(false);
    expect(toast).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Activity not found.' }),
    );
  });

  it('shows an error when the request fails', async () => {
    const save = deferSave();
    const { result } = render();

    drop(result, 2, 0);
    await wait(SAVE_DELAY);
    await save.fail(new Error('Network error'));

    expect(ids(result.current.activitiesList)).toBe('abc');
    expect(toast).toHaveBeenCalledWith(
      expect.objectContaining({ title: "Activities order wasn't saved." }),
    );
  });

  it("doesn't save when the card is back in its place", async () => {
    const { result } = render();

    drop(result, 1, 1);
    drop(result, 2, 0);
    drop(result, 0, 2);
    await wait(SAVE_DELAY);

    expect(ids(result.current.activitiesList)).toBe('abc');
    expect(reorderActivities).not.toHaveBeenCalled();
    expect(result.current.isSaving).toBe(false);
  });
});
