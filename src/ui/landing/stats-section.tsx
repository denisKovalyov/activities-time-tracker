import { ThemedScreenshot } from '@/ui/landing/themed-screenshot';
import { cn } from '@/lib/utils/common';
import last7DaysDark from '../../../public/landing/screens/last-7-days-dark.png';
import last7DaysLight from '../../../public/landing/screens/last-7-days-light.png';
import thisWeekDark from '../../../public/landing/screens/this-week-dark.png';
import thisWeekLight from '../../../public/landing/screens/this-week-light.png';

const SECTION_CLASSES = cn(
  'mx-auto flex max-w-content flex-col items-center gap-12 px-5 py-24',
  'text-center',
  'sm:px-8 md:flex-row md:text-left',
);
const TEXT_COLUMN_CLASSES = cn(
  'flex min-w-0 flex-col items-center gap-4',
  'md:flex-1 md:items-start',
);
const CARD_CLASSES = cn(
  'col-start-1 row-start-1 h-auto rounded-[18px]',
  'shadow-[0_24px_60px_-20px_rgba(11,26,33,0.45)]',
);
const CARDS_SIZES = '(min-width: 768px) 40vw, 80vw';

export const StatsSection = () => (
  <section className={SECTION_CLASSES}>
    <div className={TEXT_COLUMN_CLASSES}>
      <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-tight">
        Then look back at the week.
      </h2>
      <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
        Totals per day and per activity, split correctly at midnight in your
        time zone. Spot the days that slipped and the habits that stuck.
      </p>
    </div>
    <div className="grid w-full min-w-0 md:flex-1" aria-hidden="true">
      <ThemedScreenshot
        light={last7DaysLight}
        dark={last7DaysDark}
        sizes={CARDS_SIZES}
        className={cn(CARD_CLASSES, 'w-[72%] self-start')}
      />
      <ThemedScreenshot
        light={thisWeekLight}
        dark={thisWeekDark}
        sizes={CARDS_SIZES}
        className={cn(CARD_CLASSES, 'mt-[22%] w-[74%] justify-self-end')}
      />
    </div>
  </section>
);
