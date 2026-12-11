'use client';

import { useActionState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

import { restartEmailVerification } from '@/lib/actions/auth/email-verification';
import { toast } from '@/ui/hooks/use-toast';
import { Heading } from '@/ui/auth/common/heading';
import { LinkPrompt } from '@/ui/auth/common/link-prompt';
import { ResendButton } from './resend-button';
import { PUBLIC_ROUTES } from '@/lib/routes';

export function EmailVerificationRequestForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const verificationSent = Boolean(searchParams.get('verification_sent'));

  const [formState, action] = useActionState(
    () => restartEmailVerification(email),
    undefined,
  );

  useEffect(() => {
    if (!formState) return;

    toast({
      title: formState.message,
      variant: formState.success ? 'success' : 'destructive',
    });
  }, [formState]);

  const emailText = email && (
    <strong className="text-foreground">{email}</strong>
  );

  return (
    <div className="flex flex-col gap-6">
      <Heading title="Verify your email">
        {verificationSent ? (
          <>We sent a verification link to {emailText || 'your email'}.</>
        ) : (
          <>Confirm {emailText || 'your email'} to sign in.</>
        )}{' '}
        Open the link from the email, then sign&nbsp;in.
      </Heading>

      <form action={action}>
        <ResendButton />
      </form>

      <LinkPrompt text="Already verified?" href={PUBLIC_ROUTES.signIn}>
        Sign in
      </LinkPrompt>
    </div>
  );
}
