import Image from 'next/image';

import { HeroDial } from '@/ui/landing/hero-dial';
import { LandingHeader } from '@/ui/landing/landing-header';
import { LinkButton } from '@/ui/landing/link-button';
import { PUBLIC_ROUTES } from '@/lib/routes';
import roadAtNight from '../../../public/landing/road-at-night.jpg';
import { cn } from '@/lib/utils/common';

const BACKGROUND_CLASSES = cn(
  '-z-20 animate-hero-drift object-cover object-[50%_70%]',
  '[overflow-anchor:none]',
  'motion-reduce:animate-none',
);
const SECTION_CLASSES = cn(
  'dark relative isolate flex min-h-[min(100svh,960px)] flex-col',
  'overflow-hidden bg-background text-foreground',
);
const CONTENT_CLASSES = cn(
  'mx-auto flex w-full max-w-content flex-1 flex-col items-center gap-12 px-5',
  'pb-20 pt-10 text-center',
  'sm:px-8 lg:flex-row lg:text-left',
);
const TEXT_COLUMN_CLASSES = cn(
  'flex min-w-0 flex-col items-center gap-7',
  'lg:flex-1 lg:items-start',
);
const BUTTONS_CLASSES = cn(
  'flex w-full flex-col gap-3',
  'xs:w-auto xs:flex-row xs:flex-wrap xs:justify-center',
);

// Always dark: the photo is a night road
export const Hero = () => (
  <section className={SECTION_CLASSES}>
    <Image
      src={roadAtNight}
      alt=""
      fill
      priority
      sizes="100vw"
      placeholder="blur"
      className={BACKGROUND_CLASSES}
    />
    <div
      className="absolute inset-0 -z-10"
      style={{
        background:
          'linear-gradient(90deg, rgba(11,26,33,0.94) 0%, rgba(11,26,33,0.72) 45%, rgba(11,26,33,0.25) 78%), linear-gradient(0deg, rgb(11,26,33) 0%, rgba(11,26,33,0) 28%)',
      }}
    />

    <LandingHeader />

    <div className={CONTENT_CLASSES}>
      <div className={TEXT_COLUMN_CLASSES}>
        <h1 className="m-0 text-[clamp(40px,4.3vw,62px)] leading-[1.06]">
          <span className="block sm:whitespace-nowrap">Time is priceless.</span>{' '}
          <span className="block sm:whitespace-nowrap">
            Spend it on purpose.
          </span>
        </h1>
        <p className="max-w-lg text-xl leading-relaxed text-foreground/85">
          Create activities, start a timer in one click and see where your hours
          actually go.
        </p>
        <div className={BUTTONS_CLASSES}>
          <LinkButton href={PUBLIC_ROUTES.signUp}>
            Start tracking for free
          </LinkButton>
          <LinkButton href={PUBLIC_ROUTES.signIn} variant="ghost">
            I have an account
          </LinkButton>
        </div>
      </div>
      <div className="w-full max-w-sm lg:max-w-[420px] lg:flex-[0_1_420px]">
        <HeroDial />
      </div>
    </div>
  </section>
);
