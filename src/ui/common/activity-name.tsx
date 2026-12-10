'use client';

import { type MouseEvent, useState } from 'react';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/ui/common/tooltip';
import { useIsTruncated } from '@/ui/hooks/use-is-truncated';
import { cn } from '@/lib/utils/common';

const NAME_CLASSES = cn(
  'truncate rounded-sm',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
);

// Full name in a tooltip, only when it doesn't fit: on hover, focus or tap
export const ActivityName = ({
  name,
  className,
}: {
  name: string;
  className?: string;
}) => {
  const { ref, isTruncated } = useIsTruncated<HTMLSpanElement>(name);
  const [open, setOpen] = useState(false);

  const handleTap = (event: MouseEvent) => {
    event.preventDefault();
    setOpen((open) => !open);
  };

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip open={open && isTruncated} onOpenChange={setOpen}>
        <TooltipTrigger asChild>
          <span
            ref={ref}
            className={cn(NAME_CLASSES, className)}
            tabIndex={isTruncated ? 0 : undefined}
            onPointerDown={(event) => event.preventDefault()}
            onMouseDown={(event) => event.preventDefault()}
            onClick={handleTap}
          >
            {name}
          </span>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          align="start"
          className="max-w-72 break-words"
          // A tap on the name is outside the tooltip; it must only toggle it
          onPointerDownOutside={(event) => {
            if (ref.current?.contains(event.target as Node)) {
              event.preventDefault();
            }
          }}
        >
          {name}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
