'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from '@phosphor-icons/react';

import { cn } from '@/lib/utils/common';

const OVERLAY_CLASSES = cn(
  'fixed inset-0 z-50 bg-[rgb(5_12_16/0.55)]',
  'data-[state=open]:animate-in data-[state=closed]:animate-out',
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
);
const CONTENT_CLASSES = cn(
  'fixed left-[50%] top-[50%] z-50 grid translate-x-[-50%] translate-y-[-50%]',
  'grid-cols-[minmax(0,1fr)] gap-[22px] overflow-auto border bg-card p-6',
  'text-card-foreground shadow-dialog duration-200',
  'data-[state=open]:animate-in data-[state=closed]:animate-out',
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
  'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
  'data-[state=closed]:slide-out-to-left-1/2',
  'data-[state=closed]:slide-out-to-top-[48%]',
  'data-[state=open]:slide-in-from-left-1/2',
  'data-[state=open]:slide-in-from-top-[48%]',
  'sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:max-w-lg sm:rounded-card sm:p-7',
);
const MOBILE_WINDOW_CLASSES = cn(
  'h-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[425px]',
  'rounded-card',
);
const CLOSE_CLASSES = cn(
  'absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center',
  'rounded-[10px] text-muted-foreground transition-colors',
  'hover:bg-active hover:text-foreground focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none',
  'sm:right-6 sm:top-6',
);

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

const DialogOverlay = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) => (
  <DialogPrimitive.Overlay
    className={cn(OVERLAY_CLASSES, className)}
    {...props}
  />
);

const DialogContent = ({
  className,
  children,
  fullScreenMobile = true,
  showClose = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  fullScreenMobile?: boolean;
  showClose?: boolean;
}) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      className={cn(
        CONTENT_CLASSES,
        fullScreenMobile ? 'h-full w-full' : MOBILE_WINDOW_CLASSES,
        className,
      )}
      {...props}
    >
      {children}
      {showClose && (
        <DialogPrimitive.Close className={CLOSE_CLASSES}>
          <X className="h-[18px] w-[18px]" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </DialogPortal>
);

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('flex flex-col gap-1.5 pr-10 text-left', className)}
    {...props}
  />
);

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end',
      className,
    )}
    {...props}
  />
);

const DialogTitle = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) => (
  <DialogPrimitive.Title
    className={cn('text-[22px] font-extrabold leading-tight', className)}
    {...props}
  />
);

const DialogDescription = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) => (
  <DialogPrimitive.Description
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
);

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
