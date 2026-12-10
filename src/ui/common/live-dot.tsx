import { cn } from '@/lib/utils/common';

const DOT_CLASSES = cn(
  'h-[7px] w-[7px] flex-none animate-pulse rounded-full bg-accent',
  'motion-reduce:animate-none',
);

export const LiveDot = () => <span className={DOT_CLASSES} />;
