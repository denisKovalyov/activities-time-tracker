'use client';

import { useActionState, useEffect } from 'react';

import { googleAuthenticate } from '@/lib/actions/auth/sign-in';
import { TextSeparator } from '@/ui/common/separator';
import { toast } from '@/ui/hooks/use-toast';
import { GoogleSignInButton } from '../google-sign-in-button';

export const GoogleSignIn = () => {
  const [error, dispatch] = useActionState(googleAuthenticate, undefined);

  useEffect(() => {
    if (error) toast({ title: error, variant: 'destructive' });
  }, [error]);

  return (
    <>
      <form action={dispatch}>
        <GoogleSignInButton />
      </form>
      <TextSeparator text="or with email" />
    </>
  );
};
