// @vitest-environment jsdom
import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { RunningTimer } from '@/lib/types';
import { TitleTimer } from '@/ui/layout/title-timer';
import { TimerProvider } from '@/ui/timer/timer-provider';

vi.mock('@/lib/actions/timer', () => ({}));
vi.mock('@/ui/hooks/use-toast', () => ({ toast: vi.fn() }));
vi.mock('next/navigation', () => ({ useRouter: () => ({}) }));

const SECOND = 1000;
const PAGE_TITLE = 'Activities Time Tracker';
const ACTIVITIES = [{ id: 'a', name: 'Work' }];

const ui = (timer: RunningTimer | null) => (
  <TimerProvider
    timer={timer}
    lastStopped={null}
    totals={{}}
    totalsCountedAt={Date.now()}
  >
    <TitleTimer activities={ACTIVITIES} />
  </TimerProvider>
);

const tick = (seconds: number) =>
  act(() => vi.advanceTimersByTime(seconds * SECOND));

const runningSince = (secondsAgo: number) => ({
  activityId: 'a',
  startedAt: new Date(Date.now() - secondsAgo * SECOND),
});

const setTabHidden = (hidden: boolean) =>
  act(() => {
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(hidden);
    document.dispatchEvent(new Event('visibilitychange'));
  });

beforeEach(() => {
  vi.useFakeTimers({
    now: new Date('2026-12-12T10:00:00Z'),
    toFake: ['Date', 'setInterval', 'clearInterval'],
  });
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  document.title = PAGE_TITLE;
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('TitleTimer', () => {
  it('shows the activity name and the live run time in a hidden tab', async () => {
    render(ui(runningSince(3600 + 2 * 60 + 5)));

    setTabHidden(true);
    await tick(1);

    expect(document.title).toBe('Work · 01:02:06');
  });

  it("keeps the page's title in a visible tab", async () => {
    render(ui(runningSince(0)));

    await tick(1);

    expect(document.title).toBe(PAGE_TITLE);
  });

  it("keeps the page's title while nothing runs", () => {
    render(ui(null));

    setTabHidden(true);

    expect(document.title).toBe(PAGE_TITLE);
  });

  it("restores the page's title when the tab is shown", async () => {
    render(ui(runningSince(0)));
    setTabHidden(true);
    await tick(1);

    setTabHidden(false);

    expect(document.title).toBe(PAGE_TITLE);
  });

  it('restores the title set by the page while the tab was hidden', async () => {
    const { rerender } = render(ui(runningSince(0)));
    setTabHidden(true);
    await tick(1);

    document.title = 'Statistics';
    await tick(1);
    expect(document.title).toBe('Work · 00:00:02');

    rerender(ui(null));
    expect(document.title).toBe('Statistics');
  });

  it('restores the title when unmounted', async () => {
    const { unmount } = render(ui(runningSince(0)));
    setTabHidden(true);
    await tick(1);

    unmount();

    expect(document.title).toBe(PAGE_TITLE);
  });
});
