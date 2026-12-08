import Image from 'next/image';

import { HeroDial } from '@/ui/landing/hero-dial';
import { LandingHeader } from '@/ui/landing/landing-header';
import { LinkButton } from '@/ui/landing/link-button';
import { PUBLIC_ROUTES } from '@/lib/routes';
import roadAtNight from '../../../public/landing/road-at-night.jpg';

// Always dark: the photo is a night road
export const Hero = () => (
  <section className="dark relative isolate flex min-h-[820px] flex-col overflow-hidden bg-background text-foreground">
    <Image
      src={roadAtNight}
      alt=""
      fill
      priority
      sizes="100vw"
      placeholder="blur"
      className="-z-20 animate-hero-drift object-cover object-[50%_70%] motion-reduce:animate-none"
    />
    <div
      className="absolute inset-0 -z-10"
      style={{
        background:
          'linear-gradient(90deg, rgba(11,26,33,0.94) 0%, rgba(11,26,33,0.72) 45%, rgba(11,26,33,0.25) 78%), linear-gradient(0deg, rgb(11,26,33) 0%, rgba(11,26,33,0) 28%)',
      }}
    />

    <LandingHeader />

    <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-center gap-12 px-5 pb-20 pt-10 text-center sm:px-8 lg:flex-row lg:text-left">
      <div className="flex min-w-0 flex-col items-center gap-7 lg:flex-1 lg:items-start">
        <h1 className="m-0 text-[clamp(40px,4.3vw,62px)] leading-[1.06]">
          <span className="block sm:whitespace-nowrap">Time is priceless.</span>{' '}
          <span className="block sm:whitespace-nowrap">
            Spend it on purpose.
          </span>
        </h1>
        <p className="max-w-[500px] text-xl leading-relaxed text-foreground/85">
          Create activities, start a timer in one click and see where your hours
          actually go.
        </p>
        <div className="flex w-full flex-col gap-3 min-[480px]:w-auto min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:justify-center">
          <LinkButton href={PUBLIC_ROUTES.signUp}>
            Start tracking for free
          </LinkButton>
          <LinkButton href={PUBLIC_ROUTES.signIn} variant="ghost">
            I have an account
          </LinkButton>
        </div>
      </div>
      <div className="w-full max-w-[360px] lg:max-w-[420px] lg:flex-[0_1_420px]">
        <HeroDial />
      </div>
    </div>
  </section>
);
