'use client';

import { googleAuthenticate } from '@/lib/actions/auth/sign-in';
import { toast } from '@/ui/hooks/use-toast';
import { GoogleSignInButton } from '../google-sign-in-button';

const signInWithGoogle = async () => {
  const error = await googleAuthenticate();
  if (error) toast({ title: error, variant: 'destructive' });
};

export const GoogleSignInForm = () => (
  <form action={signInWithGoogle}>
    <GoogleSignInButton />
  </form>
);
