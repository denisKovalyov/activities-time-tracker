import { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Logo } from '@/ui/common/logo';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { APP_SHORT_NAME } from '@/lib/app-name';
import { cn } from '@/lib/utils/common';
import roadAtNight from '../../../public/landing/road-at-night.jpg';

const PHOTO_SECTION_CLASSES = cn(
  'dark absolute inset-0 isolate hidden flex-[1_1_560px] flex-col',
  'justify-between overflow-hidden bg-background px-12 py-10 text-foreground',
  'sm:flex lg:relative',
);
const PHOTO_CLASSES = cn(
  '-z-20 animate-hero-drift object-cover object-[60%_70%]',
  'motion-reduce:animate-none',
);
const SLOGAN_CLASSES =
  'text-[44px] font-extrabold leading-[1.06] tracking-[-0.025em]';
const MOBILE_LOGO_CLASSES = cn(
  'mx-auto mb-8 flex w-fit flex-col items-center gap-2 text-foreground',
  'lg:hidden',
);
const FORM_SECTION_CLASSES = cn(
  'relative flex flex-[1_1_480px] flex-col items-center px-5 py-8',
  'sm:px-6 lg:justify-center lg:py-12',
);
const FORM_CARD_CLASSES = cn(
  'my-auto w-full max-w-[400px]',
  'sm:max-w-[480px] sm:rounded-3xl sm:border sm:bg-card sm:p-10 sm:shadow-lg',
  'lg:my-0 lg:max-w-[400px] lg:rounded-none lg:border-0 lg:bg-transparent',
  'lg:p-0 lg:shadow-none',
);

const LogoLink = ({ className }: { className?: string }) => (
  <Link
    href={PUBLIC_ROUTES.home}
    className={cn('flex items-center gap-2.5 text-foreground', className)}
  >
    <span className="h-9 -translate-y-0.5">
      <Logo />
    </span>
    <span className="text-lg font-extrabold">{APP_SHORT_NAME}</span>
  </Link>
);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh">
      <section className={PHOTO_SECTION_CLASSES}>
        <Image
          src={roadAtNight}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          placeholder="blur"
          className={PHOTO_CLASSES}
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,26,33,0.75) 0%, rgba(11,26,33,0.2) 45%, rgba(11,26,33,0.9) 100%)',
          }}
        />
        <LogoLink className="hidden self-start lg:flex" />
        <div className="hidden max-w-[520px] flex-col gap-3 lg:flex">
          <p className={SLOGAN_CLASSES}>
            Time is priceless. Spend it on purpose.
          </p>
          <p className="text-[17px] text-foreground/85">
            Your timers keep running while you are away.
          </p>
        </div>
      </section>

      <main className={FORM_SECTION_CLASSES}>
        <div className={FORM_CARD_CLASSES}>
          <Link
            href={PUBLIC_ROUTES.home}
            aria-label={APP_SHORT_NAME}
            className={MOBILE_LOGO_CLASSES}
          >
            <span className="h-20">
              <Logo />
            </span>
          </Link>
          {children}
        </div>
      </main>
    </div>
  );
}
