'use client';

import { ArrowClockwise } from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import { Logo } from '@/ui/common/logo';
import { cn } from '@/lib/utils/common';

const PAGE_CLASSES = cn(
  'flex min-h-dvh flex-col items-center justify-center gap-4 px-5 py-10',
  'text-center',
);

// The whole app failed to load, e.g., the layout couldn't read the timer
export const AppError = ({ onRetry }: { onRetry: () => void }) => (
  <main className={PAGE_CLASSES}>
    <span className="h-24">
      <Logo />
    </span>
    <h1 className="mt-2 text-3xl tracking-tight">Something went wrong</h1>
    <p className="max-w-sm text-muted-foreground">
      We couldn&apos;t load your data. Check your connection and try again.
    </p>
    <Button className="mt-2" onClick={onRetry}>
      <ArrowClockwise weight="bold" size={16} />
      Try again
    </Button>
  </main>
);
