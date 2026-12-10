'use client';

import * as React from 'react';
import { X } from '@phosphor-icons/react';
import * as ToastPrimitives from '@radix-ui/react-toast';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils/common';

const VIEWPORT_CLASSES = cn(
  'fixed top-14 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4',
  'md:bottom-0 md:right-0 md:top-auto md:max-w-[420px] md:flex-col',
);
const ACTION_CLASSES = cn(
  'inline-flex h-8 shrink-0 items-center justify-center rounded-md border',
  'bg-transparent px-3 text-sm font-medium transition-colors',
  'hover:bg-secondary focus:outline-none focus:ring-1 focus:ring-ring',
  'disabled:pointer-events-none disabled:opacity-50',
);
const CLOSE_CLASSES = cn(
  'absolute right-2 top-1/2 inline-flex h-[30px] w-[30px] -translate-y-1/2',
  'items-center justify-center rounded-lg text-muted-foreground',
  'transition-colors',
  'hover:bg-active hover:text-foreground focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring',
);

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = ({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Viewport>) => (
  <ToastPrimitives.Viewport
    className={cn(VIEWPORT_CLASSES, className)}
    {...props}
  />
);

const toastVariants = cva(
  cn(
    'pointer-events-auto relative flex w-full items-center gap-3',
    'overflow-hidden rounded-[14px] border-1.5 bg-popover p-3 pr-11',
    'text-[15px] font-semibold text-popover-foreground shadow-dialog',
    'transition-all',
    'data-[swipe=cancel]:translate-x-0',
    'data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]',
    'data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)]',
    'data-[swipe=move]:transition-none data-[state=open]:animate-in',
    'data-[state=closed]:animate-out data-[swipe=end]:animate-out',
    'data-[state=closed]:fade-out-80',
    'data-[state=closed]:slide-out-to-right-full',
    'data-[state=open]:slide-in-from-top-full',
    'data-[state=open]:md:slide-in-from-bottom-full',
  ),
  {
    variants: {
      variant: {
        default: '',
        success: cn(
          'border-success/60',
          '[&_.toast-tile]:bg-success/15 [&_.toast-tile]:text-success',
        ),
        destructive: cn(
          'border-destructive/60',
          '[&_.toast-tile]:bg-destructive/15',
          '[&_.toast-tile]:text-destructive',
        ),
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

const Toast = ({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Root> &
  VariantProps<typeof toastVariants>) => {
  return (
    <ToastPrimitives.Root
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  );
};

const ToastAction = ({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Action>) => (
  <ToastPrimitives.Action
    className={cn(ACTION_CLASSES, className)}
    {...props}
  />
);

const ToastClose = ({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Close>) => (
  <ToastPrimitives.Close
    className={cn(CLOSE_CLASSES, className)}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
    <span className="sr-only">Close</span>
  </ToastPrimitives.Close>
);

const ToastTitle = ({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Title>) => (
  <ToastPrimitives.Title
    className={cn('[&+div]:text-sm', className)}
    {...props}
  />
);

const ToastDescription = ({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Description>) => (
  <ToastPrimitives.Description
    className={cn('text-sm font-normal text-muted-foreground', className)}
    {...props}
  />
);

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;

type ToastActionElement = React.ReactElement<typeof ToastAction>;

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};
