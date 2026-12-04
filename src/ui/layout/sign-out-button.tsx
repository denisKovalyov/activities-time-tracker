'use client';

import { ComponentProps, MouseEvent } from 'react';
import { signOut } from '@/lib/actions/auth/sign-out';
import { toast } from '@/ui/hooks/use-toast';

export const SignOutButton = ({
  onClick,
  ...props
}: ComponentProps<'button'>) => {
  const handleSignOut = async (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    const result = await signOut();

    if (result?.message) {
      toast({
        title: result.message,
        variant: 'destructive',
      });
    }
  };

  return <button type="button" {...props} onClick={handleSignOut} />;
};
