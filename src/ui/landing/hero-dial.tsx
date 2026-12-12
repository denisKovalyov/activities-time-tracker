import { LiveDot } from '@/ui/common/live-dot';
import { DemoClock } from '@/ui/landing/demo-clock';
import { cn } from '@/lib/utils/common';

const CENTER_CLASSES = cn(
  'absolute inset-0 flex flex-col items-center justify-center gap-1.5',
  'text-center',
);
const LABEL_CLASSES =
  'inline-flex items-center gap-2 text-base text-foreground/80';
const TIME_CLASSES =
  'text-[clamp(36px,4vw,52px)] font-light leading-tight text-accent';

const TRAILS = [
  {
    d: 'M 24 260 A 236 236 0 0 1 260 24',
    gradient: 'amber',
    width: 6,
    className: 'animate-orbit',
  },
  {
    d: 'M 456 260 A 196 196 0 0 1 260 456',
    gradient: 'red',
    width: 6,
    className: 'animate-orbit-reverse',
  },
  {
    d: 'M 104 260 A 156 156 0 0 1 260 104',
    gradient: 'amber',
    width: 5,
    className: 'animate-orbit-fast opacity-70',
  },
];

export const HeroDial = () => (
  <div className="relative aspect-square w-full">
    <svg
      viewBox="0 0 520 520"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-trail-amber" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F5B841" stopOpacity="0" />
          <stop offset="1" stopColor="#F5B841" />
        </linearGradient>
        <linearGradient id="hero-trail-red" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#EF5B3A" stopOpacity="0" />
          <stop offset="1" stopColor="#EF5B3A" />
        </linearGradient>
      </defs>
      <circle cx="260" cy="260" r="150" fill="rgba(11,26,33,0.62)" />
      {[236, 196, 156].map((r, i) => (
        <circle
          key={r}
          cx="260"
          cy="260"
          r={r}
          fill="none"
          stroke={`rgba(230,238,240,${i ? 0.12 : 0.16})`}
          strokeWidth="2"
        />
      ))}
      <g stroke="rgba(230,238,240,0.4)" strokeWidth="3" strokeLinecap="round">
        <line x1="260" y1="12" x2="260" y2="30" />
        <line x1="260" y1="490" x2="260" y2="508" />
        <line x1="12" y1="260" x2="30" y2="260" />
        <line x1="490" y1="260" x2="508" y2="260" />
      </g>
      {TRAILS.map(({ d, gradient, width, className }) => (
        <g
          key={d}
          className={cn(
            'origin-[260px_260px] motion-reduce:animate-none',
            className,
          )}
        >
          <path
            d={d}
            fill="none"
            stroke={`url(#hero-trail-${gradient})`}
            strokeWidth={width}
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
    <div className={CENTER_CLASSES}>
      <span className={LABEL_CLASSES}>
        <LiveDot />
        Road trip
      </span>
      <span className={TIME_CLASSES}>
        <DemoClock startSeconds={2533} />
      </span>
      <span className="text-sm text-foreground/80">Today 3 h 12 min</span>
    </div>
  </div>
);
