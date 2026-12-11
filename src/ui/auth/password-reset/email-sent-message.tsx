'use client';

import { useSearchParams } from 'next/navigation';
import { Heading } from '@/ui/auth/common/heading';
import { LinkPrompt } from '@/ui/auth/common/link-prompt';
import { PUBLIC_ROUTES } from '@/lib/routes';

export function EmailSentMessage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const href = `${PUBLIC_ROUTES.resetPasswordRequest}?email=${encodeURIComponent(email || '')}`;

  return (
    <div className="flex flex-col gap-6">
      <Heading title="Check your inbox">
        We sent a link to reset your password
        {email && (
          <>
            {' '}
            to <strong className="text-foreground">{email}</strong>
          </>
        )}
        . It can take a few minutes, so check the spam folder too.
      </Heading>

      <div className="flex flex-col gap-3">
        <LinkPrompt text="Didn't get the email?" href={href}>
          Try again
        </LinkPrompt>
        <LinkPrompt text="Remembered it?" href={PUBLIC_ROUTES.signIn}>
          Sign in
        </LinkPrompt>
      </div>
    </div>
  );
}
