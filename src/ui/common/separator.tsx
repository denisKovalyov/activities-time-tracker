'use client';

import * as React from 'react';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import { cn } from '@/lib/utils/common';

const Separator = ({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) => (
  <SeparatorPrimitive.Root
    decorative={decorative}
    orientation={orientation}
    className={cn(
      'shrink-0 bg-border',
      orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]',
      className,
    )}
    {...props}
  />
);

const TextSeparator = ({
  className,
  text,
}: {
  text: string;
  className?: string;
}) => (
  <div
    className={cn(
      'flex items-center gap-3 text-sm text-muted-foreground',
      className,
    )}
  >
    <Separator className="shrink" />
    <p className="shrink-0">{text}</p>
    <Separator className="shrink" />
  </div>
);

export { Separator, TextSeparator };
