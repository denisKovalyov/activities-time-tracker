'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/common';

export type InputProps = React.ComponentProps<'input'>;

const INPUT_CLASSES = cn(
  'flex h-11 w-full rounded-xl border-1.5 bg-raised px-3.5 text-base',
  'text-foreground transition',
  'file:border-0 file:bg-transparent file:text-sm file:font-medium',
  'placeholder:text-muted-foreground focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed',
  'disabled:opacity-50',
  'aria-[invalid=true]:border-destructive aria-[invalid=true]:bg-invalid',
  'aria-[invalid=true]:focus-visible:border-border',
);

const Input = ({ className, type, ...props }: InputProps) => {
  return (
    <input type={type} className={cn(INPUT_CLASSES, className)} {...props} />
  );
};

export { Input };
