'use client';

import { usePathname } from 'next/navigation';
import { ArrowClockwise, Warning } from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import { MENU_ITEMS } from '@/ui/layout/constants';
import { PageTitle } from '@/ui/layout/page-title';
import { useTimer } from '@/ui/timer/timer-provider';

const MESSAGE_CLASSES =
  'flex flex-1 flex-col items-center justify-center gap-3.5 pb-20 text-center';

// A page that failed to load; the navigation and the timer stay
export const PageError = ({ onRetry }: { onRetry: () => void }) => {
  const pathname = usePathname();
  const { activeId } = useTimer();
  const page = MENU_ITEMS.find(({ path }) => path === pathname);

  return (
    <div className="flex h-full flex-col">
      {page && <PageTitle>{page.text}</PageTitle>}
      <div className={MESSAGE_CLASSES}>
        <Warning
          size={48}
          weight="duotone"
          className="text-destructive"
          aria-hidden
        />
        <h2 className="text-2xl">Couldn&apos;t load this page</h2>
        <p className="text-muted-foreground">
          Check your connection and try again.
          {activeId && (
            <>
              <br />
              Your timer is still running.
            </>
          )}
        </p>
        <Button className="mt-1.5" onClick={onRetry}>
          <ArrowClockwise weight="bold" size={16} />
          Try again
        </Button>
      </div>
    </div>
  );
};
