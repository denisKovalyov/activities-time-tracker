import Link from 'next/link';

import { Logo } from '@/ui/common/logo';
import { LinkButton } from '@/ui/landing/link-button';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { APP_SHORT_NAME } from '@/lib/app-name';
import { cn } from '@/lib/utils/common';

const HEADER_CLASSES = cn(
  'mx-auto flex w-full max-w-content items-center justify-between gap-4 px-5',
  'py-5',
  'sm:px-8',
);

export const LandingHeader = () => (
  <header className={HEADER_CLASSES}>
    <Link
      href={PUBLIC_ROUTES.home}
      className="flex items-center gap-2.5 text-foreground"
    >
      <span className="h-9 -translate-y-0.5">
        <Logo intro />
      </span>
      <span className="text-lg font-extrabold max-[399px]:sr-only">
        {APP_SHORT_NAME}
      </span>
    </Link>
    <nav className="flex shrink-0 items-center gap-2 xs:gap-3">
      <LinkButton href={PUBLIC_ROUTES.signIn} variant="ghost" size="sm">
        Sign in
      </LinkButton>
      <LinkButton href={PUBLIC_ROUTES.signUp} size="sm">
        Sign up
      </LinkButton>
    </nav>
  </header>
);
