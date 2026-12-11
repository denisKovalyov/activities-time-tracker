'use client';

import { useId } from 'react';

import { cn } from '@/lib/utils/common';

const GROUP_CLASSES = cn(
  'inline-flex items-center gap-1 rounded-full border bg-raised p-1',
  'text-muted-foreground',
);
const OPTION_CLASSES = cn(
  'inline-flex min-h-[34px] cursor-pointer items-center justify-center',
  'whitespace-nowrap rounded-full px-4 text-sm font-bold transition-colors',
  'hover:text-foreground',
  'peer-checked:bg-accent peer-checked:text-accent-foreground',
  'peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
  'peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
);

export type SegmentedOption<T extends string> = { value: T; label: string };

// Native radios: arrow keys move between the options
export const SegmentedControl = <T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: SegmentedOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
  className?: string;
}) => {
  const name = useId();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(GROUP_CLASSES, className)}
    >
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="peer sr-only"
          />
          <span className={OPTION_CLASSES}>{option.label}</span>
        </label>
      ))}
    </div>
  );
};
