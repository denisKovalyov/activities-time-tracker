// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Toaster } from '@/ui/common/toaster';
import { toast } from '@/ui/hooks/use-toast';

// The closed toast is removed after its animation, 1.5 s later
const REMOVE_DELAY = 1500;

const wait = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const show = (props: Parameters<typeof toast>[0]) => {
  let shown!: ReturnType<typeof toast>;
  act(() => {
    shown = toast(props);
  });
  return shown;
};

beforeEach(() => {
  vi.useFakeTimers();
  render(<Toaster />);
});

afterEach(() => {
  wait(10_000);
  cleanup();
  vi.useRealTimers();
});

describe('toast', () => {
  it('shows a success toast for 2 s', () => {
    show({ title: 'Saved', variant: 'success' });

    wait(1900);
    expect(screen.queryByText('Saved')).not.toBeNull();

    wait(100 + REMOVE_DELAY);
    expect(screen.queryByText('Saved')).toBeNull();
  });

  it('shows an error toast for 4 s', () => {
    show({ title: 'Failed', variant: 'destructive' });

    wait(3900);
    expect(screen.queryByText('Failed')).not.toBeNull();

    wait(100 + REMOVE_DELAY);
    expect(screen.queryByText('Failed')).toBeNull();
  });

  it('closes toasts after one was closed with the pointer over it', () => {
    const first = show({ title: 'First', variant: 'success' });
    fireEvent.pointerMove(screen.getByText('First').closest('[role=region]')!);
    act(() => first.dismiss());
    wait(REMOVE_DELAY);

    show({ title: 'Second', variant: 'success' });
    wait(2000 + REMOVE_DELAY);

    expect(screen.queryByText('Second')).toBeNull();
  });
});
