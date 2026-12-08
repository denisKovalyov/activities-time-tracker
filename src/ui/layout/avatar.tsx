import { cn } from '@/lib/utils/common';

export const Avatar = ({
  name,
  email,
  className,
}: {
  name: string;
  email: string;
  className?: string;
}) => (
  <span
    aria-hidden="true"
    className={cn(
      'flex h-9 w-9 flex-none items-center justify-center rounded-full bg-active font-extrabold text-foreground',
      className,
    )}
  >
    {(name.trim() || email).charAt(0).toUpperCase()}
  </span>
);
