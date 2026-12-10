'use client';

import { useSearchParams } from 'next/navigation';
import { AuthHeading } from '@/ui/auth/common/auth-heading';
import { AuthFooterLink } from '@/ui/auth/common/auth-footer-link';
import { PUBLIC_ROUTES } from '@/lib/routes';

export function EmailSentMessage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const href = `${PUBLIC_ROUTES.resetPasswordRequest}?email=${encodeURIComponent(email || '')}`;

  return (
    <div className="flex flex-col gap-6">
      <AuthHeading title="Check your inbox">
        We sent a link to reset your password
        {email && (
          <>
            {' '}
            to <strong className="text-foreground">{email}</strong>
          </>
        )}
        . It can take a few minutes, so check the spam folder too.
      </AuthHeading>

      <div className="flex flex-col gap-3">
        <AuthFooterLink text="Didn't get the email?" href={href}>
          Try again
        </AuthFooterLink>
        <AuthFooterLink text="Remembered it?" href={PUBLIC_ROUTES.signIn}>
          Sign in
        </AuthFooterLink>
      </div>
    </div>
  );
}
