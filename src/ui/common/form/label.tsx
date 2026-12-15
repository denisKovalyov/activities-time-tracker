'use client';

import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/common';

const labelVariants = cva([
  'block text-sm font-bold leading-none transition-opacity',
  'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
  '[fieldset:disabled_&]:opacity-50',
]);

const Label = ({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root> &
  VariantProps<typeof labelVariants>) => (
  <LabelPrimitive.Root className={cn(labelVariants(), className)} {...props} />
);

export { Label };
