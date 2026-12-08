import { useId } from 'react';

import { cn } from '@/lib/utils/common';

// `animate`: a running stopwatch (loader). `intro`: plays once, from play to
// a running stopwatch and back to play.
export const Logo = ({
  animate = false,
  intro = false,
  className,
}: {
  animate?: boolean;
  intro?: boolean;
  className?: string;
}) => {
  const trailId = useId();
  const introClass = (name: string) =>
    intro && cn(name, 'motion-reduce:animate-none');

  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('h-full w-auto text-foreground', className)}
    >
      <defs>
        <linearGradient id={trailId} x1="0" y1="1" x2="1" y2="0">
          <stop
            offset="0"
            style={{ stopColor: 'hsl(var(--accent))' }}
            stopOpacity="0"
          />
          <stop offset="1" style={{ stopColor: 'hsl(var(--accent))' }} />
        </linearGradient>
      </defs>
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
      <g
        className={cn(
          'origin-[24px_27px]',
          animate &&
            'animate-[spin_1.6s_linear_infinite] motion-reduce:animate-none',
          introClass('animate-logo-intro-sweep'),
        )}
      >
        <circle
          cx="24"
          cy="27"
          r="17"
          fill="none"
          stroke={`url(#${trailId})`}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="65 200"
          transform="rotate(-250 24 27)"
        />
        {(animate || intro) && (
          <line
            x1="24"
            y1="27"
            x2="32.2"
            y2="22.3"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={cn(
              introClass('animate-logo-intro-hand'),
              intro && 'motion-reduce:opacity-0',
            )}
          />
        )}
      </g>
      {(animate || intro) && (
        <circle
          cx="24"
          cy="27"
          r="3"
          fill="currentColor"
          className={cn(
            introClass('animate-logo-intro-hand'),
            intro && 'motion-reduce:opacity-0',
          )}
        />
      )}
      {!animate && (
        <path
          d="M20.5 20 L31.5 27 L20.5 34 Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className={cn(
            'origin-[25px_27px]',
            introClass('animate-logo-intro-play'),
          )}
        />
      )}
    </svg>
  );
};
