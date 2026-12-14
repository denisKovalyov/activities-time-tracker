'use client';

import { useState, useEffect, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form } from '@/ui/common/form';
import { PasswordField } from '@/ui/auth/password-field';
import { Button } from '@/ui/common/button';
import { Skeleton } from '@/ui/common/skeleton';
import { toast } from '@/ui/hooks/use-toast';
import { Heading } from '@/ui/auth/common/heading';
import { SyncTimeZoneCookie } from '@/ui/auth/sync-time-zone-cookie';
import { SaveNewPasswordSchema } from '@/lib/validation';
import { authenticate } from '@/lib/actions/auth/sign-in';
import {
  checkResetPasswordLink,
  saveNewPassword,
} from '@/lib/actions/auth/reset-password';
import { PendingFieldset } from '@/ui/common/form/pending-fieldset';

const showError = (title: string) => toast({ title, variant: 'destructive' });

export function PasswordSaveForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const token = searchParams.get('token');

  const [isCheckingLink, setIsCheckingLink] = useState(true);
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof SaveNewPasswordSchema>>({
    resolver: zodResolver(SaveNewPasswordSchema),
    defaultValues: {
      password: '',
    },
  });

  useEffect(() => {
    checkResetPasswordLink(email, token).then((value) => {
      if (value?.message) showError(value.message);
      setIsCheckingLink(false);
    });
  }, [email, token]);

  const onSubmit = (values: z.infer<typeof SaveNewPasswordSchema>) =>
    startTransition(async () => {
      const result = await saveNewPassword(email, token, values.password);

      if (result?.message) {
        showError(result.message);
        return;
      }

      const loginResult = await authenticate({
        email: email || '',
        password: values.password,
      });

      if (loginResult?.message) showError('Something went wrong');
    });

  if (isCheckingLink) {
    return <Skeleton className="h-72 w-full rounded-xl" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <SyncTimeZoneCookie />
      <Heading title="Set a new password">
        Choose a new password for{' '}
        <strong className="text-foreground">{email}</strong>.
      </Heading>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <PendingFieldset pending={isPending} className="flex flex-col gap-4">
            <PasswordField label="New password" />
            <Button
              type="submit"
              size="lg"
              className="mt-2 w-full"
              loading={isPending}
            >
              Save and sign in
            </Button>
          </PendingFieldset>
        </form>
      </Form>
    </div>
  );
}
