import Link from 'next/link';

import { Logo } from '@/ui/common/logo';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { APP_SHORT_NAME } from '@/lib/app-name';
import { cn } from '@/lib/utils/common';

const CONTENT_CLASSES = cn(
  'mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-8',
  'gap-y-3 px-5 py-4 text-sm text-muted-foreground',
  'sm:px-8',
);

const FOOTER_LINKS = [
  { name: 'Sign in', href: PUBLIC_ROUTES.signIn },
  { name: 'Sign up', href: PUBLIC_ROUTES.signUp },
  { name: 'Privacy policy', href: PUBLIC_ROUTES.privacyPolicy },
  { name: 'Support', href: `mailto:${process.env.APP_SUPPORT_EMAIL}` },
];

const link = 'text-muted-foreground hover:text-foreground';

export const LandingFooter = () => (
  <footer className="border-t border-border bg-background">
    <div className={CONTENT_CLASSES}>
      <div className="flex items-center gap-2.5 text-foreground">
        <span className="h-6 -translate-y-0.5">
          <Logo />
        </span>
        <span className="font-extrabold">{APP_SHORT_NAME}</span>
        <span className="text-muted-foreground">
          © 2024–{new Date().getFullYear()}
        </span>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
        {FOOTER_LINKS.map(({ name, href }) => (
          <Link key={name} href={href} className={link}>
            {name}
          </Link>
        ))}
      </nav>
      <span>
        Photo by{' '}
        <a
          href="https://unsplash.com/photos/1kx0SxvMKcc"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          David Becker
        </a>{' '}
        on{' '}
        <a
          href="https://unsplash.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          Unsplash
        </a>
      </span>
    </div>
  </footer>
);
