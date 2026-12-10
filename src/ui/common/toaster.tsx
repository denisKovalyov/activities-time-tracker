'use client';

import { CheckCircle, WarningCircle } from '@phosphor-icons/react';

import { useToast } from '@/ui/hooks/use-toast';
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/ui/common/toast';
import { cn } from '@/lib/utils/common';

const TILE_CLASSES = cn(
  'toast-tile flex h-[34px] w-[34px] flex-none items-center justify-center',
  'rounded-[10px]',
);

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        const StatusIcon =
          props.variant === 'success'
            ? CheckCircle
            : props.variant === 'destructive'
              ? WarningCircle
              : null;

        return (
          <Toast key={id} {...props}>
            {StatusIcon && (
              <span className={TILE_CLASSES}>
                <StatusIcon size={20} />
              </span>
            )}
            <div className="grid min-w-0 gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}
