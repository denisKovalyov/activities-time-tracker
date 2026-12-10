'use client';

import { useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/ui/common/button';
import { Form, FormFieldInput } from '@/ui/common/form';
import { toast } from '@/ui/hooks/use-toast';
import { AuthHeading } from '@/ui/auth/common/auth-heading';
import { AuthFooterLink } from '@/ui/auth/common/auth-footer-link';
import { SendResetPasswordLinkSchema } from '@/lib/validation';
import { sendResetPasswordLink } from '@/lib/actions/auth/reset-password';
import { PUBLIC_ROUTES } from '@/lib/routes';

const TEXT =
  'Enter the email you signed up with and we will send you a link to set a new password.';
const TEXT_NOT_FOUND_LINK =
  'The link to reset your password was not found or has expired. Enter your email to get a new one.';

export function SendLinkForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const notFoundLink = searchParams.get('not-found-link');
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof SendResetPasswordLinkSchema>>({
    resolver: zodResolver(SendResetPasswordLinkSchema),
    defaultValues: {
      email: email || '',
    },
  });

  const onSubmit = (values: z.infer<typeof SendResetPasswordLinkSchema>) =>
    startTransition(async () => {
      const result = await sendResetPasswordLink(values.email);
      if (result?.message) {
        toast({ title: result.message, variant: 'destructive' });
      }
    });

  return (
    <div className="flex flex-col gap-6">
      <AuthHeading
        title={notFoundLink ? 'Link not found or expired' : 'Reset password'}
      >
        {notFoundLink ? TEXT_NOT_FOUND_LINK : TEXT}
      </AuthHeading>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FormFieldInput
            name="email"
            label="Email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
          <Button
            type="submit"
            size="lg"
            className="mt-2 w-full"
            loading={isPending}
          >
            {notFoundLink ? 'Send a new link' : 'Send link'}
          </Button>
        </form>
      </Form>

      <AuthFooterLink text="Remembered it?" href={PUBLIC_ROUTES.signIn}>
        Sign in
      </AuthFooterLink>
    </div>
  );
}
