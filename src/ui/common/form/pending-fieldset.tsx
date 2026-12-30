'use client';

import {
  type ComponentProps,
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useRef,
} from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils/common';

const PendingContext = createContext(false);

const FOCUSABLE = [
  'input:not([tabindex="-1"])',
  'button:not([tabindex="-1"])',
  'textarea',
  'select',
  '[tabindex="0"]',
].join(', ');

const isEnabled = (element: HTMLElement) => !element.matches(':disabled');

export const findFocusTarget = (
  fieldset: HTMLFieldSetElement,
  lastFocused: HTMLElement | null,
) => {
  const invalid = fieldset.querySelector<HTMLElement>('[aria-invalid="true"]');
  // A group (like the icon grid) gets the focus on its item in the tab order
  const invalidTarget = invalid?.matches(FOCUSABLE)
    ? invalid
    : invalid?.querySelector<HTMLElement>(FOCUSABLE);
  if (invalidTarget) return invalidTarget;

  // The last focused element can end up disabled, like the Save button after
  // the values are reset
  if (lastFocused?.isConnected && isEnabled(lastFocused)) return lastFocused;
  return [...fieldset.querySelectorAll<HTMLElement>(FOCUSABLE)].find(isEnabled);
};

// Locks the fields while a request runs. Disabling them drops the focus, so
// afterwards it goes to the first field with an error, or back where it was.
export const PendingFieldset = ({
  pending,
  className,
  children,
}: {
  pending: boolean;
  className?: string;
  children: ReactNode;
}) => {
  const fieldset = useRef<HTMLFieldSetElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const wasPending = useRef(false);

  useEffect(() => {
    if (pending) {
      wasPending.current = true;
      return;
    }
    if (!wasPending.current || !fieldset.current) return;
    wasPending.current = false;

    const active = document.activeElement;
    const focusMovedAway =
      active && active !== document.body && !fieldset.current.contains(active);
    if (focusMovedAway) return;

    findFocusTarget(fieldset.current, lastFocused.current)?.focus();
  }, [pending]);

  return (
    <fieldset
      ref={fieldset}
      disabled={pending}
      className={cn('min-w-0', className)}
      onFocus={(event) => {
        lastFocused.current = event.target;
      }}
    >
      <PendingContext.Provider value={pending}>
        {children}
      </PendingContext.Provider>
    </fieldset>
  );
};

// A fieldset doesn't disable links, so they lock themselves
export const PendingFieldsetLink = ({
  className,
  ...props
}: ComponentProps<typeof Link>) => {
  const pending = useContext(PendingContext);

  return (
    <Link
      {...props}
      aria-disabled={pending || undefined}
      tabIndex={pending ? -1 : undefined}
      className={cn(
        'transition-opacity',
        pending && 'pointer-events-none opacity-50',
        className,
      )}
    />
  );
};
