import { LinkButton } from '@/ui/landing/link-button';
import { ThemedScreenshot } from '@/ui/landing/themed-screenshot';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils/common';
import dashboardDark from '../../../public/landing/screens/dashboard-desktop-dark.png';
import dashboardLight from '../../../public/landing/screens/dashboard-desktop-light.png';
import statisticsPhoneDark from '../../../public/landing/screens/statistics-phone-dark.png';
import statisticsPhoneLight from '../../../public/landing/screens/statistics-phone-light.png';

const CONTENT_CLASSES = cn(
  'mx-auto flex max-w-content flex-col items-center gap-14 px-5 py-24',
  'text-center',
  'sm:px-8 lg:flex-row lg:text-left',
);
const TEXT_COLUMN_CLASSES = cn(
  'flex flex-col items-center gap-6',
  'lg:flex-1 lg:items-start',
);
const SCREENS_CLASSES = cn(
  'relative w-full min-w-0 max-w-2xl pb-[8%] pr-[8%] pt-[5%] text-left',
  'lg:flex-[1_1_520px]',
);
const BROWSER_CLASSES = cn(
  'overflow-hidden rounded-[14px] border bg-card',
  'shadow-[0_40px_80px_-40px_rgba(11,26,33,0.6)]',
);
// Sizes in % of the browser window (cqw for the phone's corners), so the phone
// covers the same spot of the dashboard at any width
const BROWSER_BAR_CLASSES =
  'flex items-center gap-[1%] border-b bg-raised px-[2%] py-[1.6%]';
const BROWSER_DOT_CLASSES = 'aspect-square w-[1.4%] rounded-full bg-border';
const PHONE_CLASSES = cn(
  'absolute -right-[9%] top-[25%] w-[26%] overflow-hidden',
  'rounded-[5cqw] bg-[#56656C] p-[0.6cqw] dark:bg-[#0A1418]',
  'shadow-[0_30px_60px_-30px_rgba(11,26,33,0.7)]',
);

const PHONE_SCREEN_CLASSES = 'overflow-hidden rounded-[4.4cqw] bg-background';
const DYNAMIC_ISLAND_CLASSES =
  'mx-auto my-[3%] aspect-[3.4/1] w-[28%] rounded-full bg-black';

export const CTASection = () => (
  <section className="border-t border-border bg-card">
    <div className={CONTENT_CLASSES}>
      <div className={TEXT_COLUMN_CLASSES}>
        <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-tight">
          Every&nbsp;minute, in&nbsp;motion.
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
          Start the timer on your laptop, stop it from your phone on the way
          home. Your day stays in one place.
        </p>
        <LinkButton href={PUBLIC_ROUTES.signUp}>
          Create a free account
        </LinkButton>
      </div>
      <div className={SCREENS_CLASSES} aria-hidden="true">
        <div className="relative [container-type:inline-size]">
          <div className={BROWSER_CLASSES}>
            <div className={BROWSER_BAR_CLASSES}>
              <span className={BROWSER_DOT_CLASSES} />
              <span className={BROWSER_DOT_CLASSES} />
              <span className={BROWSER_DOT_CLASSES} />
            </div>
            <ThemedScreenshot
              light={dashboardLight}
              dark={dashboardDark}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="h-auto w-full"
            />
          </div>
          <div className={PHONE_CLASSES}>
            <div className={PHONE_SCREEN_CLASSES}>
              <div className={DYNAMIC_ISLAND_CLASSES} />
              <ThemedScreenshot
                light={statisticsPhoneLight}
                dark={statisticsPhoneDark}
                sizes="(min-width: 1024px) 12vw, 26vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
