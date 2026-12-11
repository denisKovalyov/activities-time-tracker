import type { Metadata } from 'next';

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

const StoppedStopwatch = () => (
  <svg
    viewBox="0 0 48 48"
    aria-hidden="true"
    className="h-[0.875em] w-auto translate-y-[0.033em]"
  >
    <rect x="20.5" y="1.5" width="7" height="4" rx="2" fill="currentColor" />
    <circle
      cx="24"
      cy="27"
      r="17"
      fill="none"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeWidth="4.5"
    />
    <path
      d="M24 27V16"
      stroke="hsl(var(--accent))"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="24" cy="27" r="2.6" fill="currentColor" />
  </svg>
);

export default function NotFound() {
  return (
    <main className={PAGE_CLASSES}>
      <p className={CODE_CLASSES} aria-label="404">
        4<StoppedStopwatch />4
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
