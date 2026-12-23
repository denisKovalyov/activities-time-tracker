import * as React from 'react';
import { Spinner } from '@/ui/common/spinner';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/common';

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'rounded-full font-bold',
    'transition-[color,background-color,border-color,opacity]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    'focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        default: 'bg-accent text-accent-foreground hover:bg-accent/85',
        outline: 'border-1.5 bg-transparent text-foreground hover:bg-active',
        ghost: 'text-muted-foreground hover:bg-active hover:text-foreground',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/85',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-[18px] text-[15px]',
        sm: 'h-8 px-3.5 text-[13px]',
        lg: 'h-12 px-[22px] text-base',
        icon: 'h-9 w-9 rounded-[10px]',
        iconLg: 'h-16 w-16',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = ({
  className,
  variant,
  loading,
  size,
  disabled,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        buttonVariants({ variant, size, className }),
        loading && 'relative disabled:opacity-100',
      )}
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || props['aria-busy']}
    >
      {loading ? (
        <>
          <span className="invisible contents">{children}</span>
          <span className="absolute h-full w-full">
            <Spinner />
          </span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export { Button, buttonVariants };
