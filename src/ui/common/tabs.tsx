'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';

import { cn } from '@/lib/utils/common';

const LIST_CLASSES = cn(
  'inline-flex items-center gap-1 rounded-full border bg-raised p-1',
  'text-muted-foreground',
);
const TRIGGER_CLASSES = cn(
  'inline-flex min-h-[34px] items-center justify-center whitespace-nowrap',
  'rounded-full px-4 text-sm font-bold ring-offset-background',
  'transition-colors',
  'hover:text-foreground focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-ring focus-visible:ring-offset-2',
  'disabled:pointer-events-none disabled:opacity-50',
  'data-[state=active]:bg-accent data-[state=active]:text-accent-foreground',
);
const CONTENT_CLASSES = cn(
  'mt-6 ring-offset-background',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:ring-offset-2',
);

const Tabs = TabsPrimitive.Root;

const TabsList = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List className={cn(LIST_CLASSES, className)} {...props} />
);

const TabsTrigger = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger
    className={cn(TRIGGER_CLASSES, className)}
    {...props}
  />
);

const TabsContent = ({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) => (
  <TabsPrimitive.Content
    className={cn(CONTENT_CLASSES, className)}
    {...props}
  />
);

export { Tabs, TabsList, TabsTrigger, TabsContent };
