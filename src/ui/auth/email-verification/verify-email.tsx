'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { verifyEmail } from '@/lib/actions/auth/email-verification';
import { buttonVariants } from '@/ui/common/button';
import { Skeleton } from '@/ui/common/skeleton';
import { AuthHeading } from '@/ui/auth/common/auth-heading';
import { PUBLIC_ROUTES } from '@/lib/routes';

type Result = { success?: boolean; message: string };

export function VerifyEmail() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const token = searchParams.get('token');

  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    verifyEmail(email, token).then(setResult);
  }, [email, token]);

  if (!result) {
    return <Skeleton className="h-48 w-full rounded-xl" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <AuthHeading
        title={result.success ? 'Email verified' : 'Email not verified'}
      >
        {result.message}
      </AuthHeading>
      <Link
        href={PUBLIC_ROUTES.signIn}
        className={buttonVariants({ size: 'lg', className: 'w-full' })}
      >
        Go to sign in
      </Link>
    </div>
  );
}
