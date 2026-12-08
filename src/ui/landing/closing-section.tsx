import { DemoClock } from '@/ui/landing/demo-clock';
import { LinkButton } from '@/ui/landing/link-button';
import { WeekBars } from '@/ui/landing/week-section';
import { PUBLIC_ROUTES } from '@/lib/routes';

const ACTIVITIES = [
  { name: 'Reading', time: '00:25:00', color: '#8FC1D4' },
  { name: 'Deep work', time: '01:23:00', color: '#EF5B3A' },
  { name: 'English', time: '00:00:00', color: '#B7A6E8' },
];

const TOTALS = [
  { name: 'Deep work', time: '9 h 05', color: '#EF5B3A' },
  { name: 'Cycling', time: '4 h 50', color: '#F5B841' },
  { name: 'Reading', time: '3 h 15', color: '#8FC1D4' },
];

const row =
  'flex items-center gap-2.5 rounded-xl border border-border bg-card p-3';

const Tablet = () => (
  <div className="aspect-[4/3] rounded-[28px] border-[12px] border-[#1B323C] bg-background p-[6%] shadow-[0_40px_80px_-40px_rgba(11,26,33,0.6)]">
    <div className="flex h-full gap-[6%]">
      <div className="flex flex-1 flex-col">
        <span className="text-lg font-extrabold">This week</span>
        <span className="text-xs text-muted-foreground">18 h 40 min</span>
        <WeekBars className="mt-4 flex-1" />
      </div>
      <div className="hidden w-2/5 flex-col justify-end gap-2 sm:flex">
        {TOTALS.map(({ name, time, color }) => (
          <div key={name} className={row}>
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: color }}
            />
            <span className="flex-1 truncate text-sm">{name}</span>
            <span className="text-sm font-bold">{time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Phone = () => (
  <div className="absolute bottom-0 right-0 flex aspect-[9/19] w-[30%] min-w-[150px] flex-col overflow-hidden rounded-[30px] border-8 border-[#1B323C] bg-background shadow-[0_30px_60px_-30px_rgba(11,26,33,0.7)]">
    <div className="flex flex-col px-3 pb-2 pt-4">
      <span className="text-base font-extrabold">Today</span>
      <span className="text-[11px] text-muted-foreground">
        Tracked 3 h 12 min
      </span>
    </div>
    <div className="flex flex-col gap-1.5 px-2">
      <div className={`${row} border-[1.5px] border-accent p-2`}>
        <span className="h-5 w-5 shrink-0 rounded-md bg-accent" />
        <span className="flex-1 truncate text-xs font-bold">Cycling</span>
        <span className="text-xs text-primary">
          <DemoClock startSeconds={2533} />
        </span>
      </div>
      {ACTIVITIES.map(({ name, time, color }) => (
        <div key={name} className={`${row} p-2`}>
          <span
            className="h-5 w-5 shrink-0 rounded-md"
            style={{ background: color }}
          />
          <span className="flex-1 truncate text-xs font-bold">{name}</span>
          <span className="text-xs tabular-nums text-muted-foreground">
            {time}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const ClosingSection = () => (
  <section className="border-t border-border bg-card">
    <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-14 px-5 py-24 text-center sm:px-8 lg:flex-row lg:text-left">
      <div className="flex min-w-0 flex-col items-center gap-6 lg:flex-1 lg:items-start">
        <h2 className="m-0 text-[clamp(40px,5.4vw,72px)] leading-[1.02]">
          Every minute, in motion.
        </h2>
        <p className="max-w-[440px] text-lg leading-relaxed text-muted-foreground">
          Start the timer on your laptop, stop it from your phone on the way
          home. Your day stays in one place.
        </p>
        <LinkButton href={PUBLIC_ROUTES.signUp}>
          Create a free account
        </LinkButton>
      </div>
      <div
        className="relative w-full min-w-0 max-w-[640px] pb-12 pr-[8%] text-left lg:flex-[1_1_520px]"
        aria-hidden="true"
      >
        <Tablet />
        <Phone />
      </div>
    </div>
  </section>
);
