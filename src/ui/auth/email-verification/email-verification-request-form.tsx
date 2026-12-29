'use client';

import { useTransition } from 'react';
import { useSearchParams } from 'next/navigation';

import { restartEmailVerification } from '@/lib/actions/auth/email-verification';
import { Button } from '@/ui/common/button';
import { toast } from '@/ui/hooks/use-toast';
import { Heading } from '@/ui/auth/common/heading';
import { LinkPrompt } from '@/ui/auth/common/link-prompt';
import { PendingFieldset } from '@/ui/common/form/pending-fieldset';
import { PUBLIC_ROUTES } from '@/lib/routes';

export function EmailVerificationRequestForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const verificationSent = Boolean(searchParams.get('verification_sent'));

  const [isPending, startTransition] = useTransition();

  const resend = () =>
    startTransition(async () => {
      const result = await restartEmailVerification(email);

      toast({
        title: result.message,
        variant: result.success ? 'success' : 'destructive',
      });
    });

  const emailText = email && (
    <strong className="text-foreground">{email}</strong>
  );

  return (
    <PendingFieldset pending={isPending} className="flex flex-col gap-6">
      <Heading title="Verify your email">
        {verificationSent ? (
          <>We sent a verification link to {emailText || 'your email'}.</>
        ) : (
          <>Confirm {emailText || 'your email'} to sign in.</>
        )}{' '}
        Open the link from the email, then sign&nbsp;in.
      </Heading>

      <Button
        variant="outline"
        size="lg"
        className="w-full"
        loading={isPending}
        onClick={resend}
      >
        Send the link again
      </Button>

      <LinkPrompt text="Already verified?" href={PUBLIC_ROUTES.signIn}>
        Sign in
      </LinkPrompt>
    </PendingFieldset>
  );
}
