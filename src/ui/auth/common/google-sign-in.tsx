'use client';

import { googleAuthenticate } from '@/lib/actions/auth/sign-in';
import { TextSeparator } from '@/ui/common/separator';
import { toast } from '@/ui/hooks/use-toast';
import { GoogleSignInButton } from '../google-sign-in-button';

const signInWithGoogle = async () => {
  const error = await googleAuthenticate();
  if (error) toast({ title: error, variant: 'destructive' });
};

export const GoogleSignIn = () => (
  <>
    <form action={signInWithGoogle}>
      <GoogleSignInButton />
    </form>
    <TextSeparator text="or with email" />
  </>
);
