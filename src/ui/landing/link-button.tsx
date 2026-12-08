import Link from 'next/link';
import { ComponentProps } from 'react';

import { cn } from '@/lib/utils/common';

const VARIANTS = {
  primary: 'bg-accent text-accent-foreground hover:brightness-110',
  ghost:
    'border-[1.5px] border-foreground/35 bg-background/35 text-foreground hover:border-foreground',
};

export const LinkButton = ({
  variant = 'primary',
  size = 'default',
  className,
  ...props
}: ComponentProps<typeof Link> & {
  variant?: keyof typeof VARIANTS;
  size?: 'default' | 'sm';
}) => (
  <Link
    className={cn(
      'inline-flex items-center justify-center rounded-full pt-1 font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      size === 'sm' ? 'min-h-11 px-5 text-base' : 'min-h-12 px-6 text-[17px]',
      VARIANTS[variant],
      className,
    )}
    {...props}
  />
);
