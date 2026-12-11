import type { Metadata } from 'next';

import { Logo } from '@/ui/common/logo';
import { LinkButton } from '@/ui/landing/link-button';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils/common';

export const metadata: Metadata = { title: 'Page not found' };

const PAGE_CLASSES = cn(
  'flex min-h-dvh flex-col items-center justify-center gap-4 px-5 py-10',
  'text-center',
);
const CODE_CLASSES = cn(
  'flex items-baseline gap-[0.06em] text-8xl font-extrabold leading-none',
  'tracking-tight sm:text-[150px]',
);

export default function NotFound() {
  return (
    <main className={PAGE_CLASSES}>
      <p className={CODE_CLASSES} aria-label="404">
        4<Logo intro className="h-[0.875em] translate-y-[0.033em]" />4
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight">
        Nothing tracked here
      </h1>
      <p className="text-muted-foreground">
        The link may be broken,
        <br />
        or the page was moved or removed.
      </p>
      <LinkButton href={PUBLIC_ROUTES.home} size="sm" className="mt-2">
        Back to home
      </LinkButton>
    </main>
  );
}
