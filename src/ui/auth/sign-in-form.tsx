'use client';

import { useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Credentials } from '@/lib/types';
import { SignInSchema } from '@/lib/validation';
import { authenticate } from '@/lib/actions/auth/sign-in';
import { Button } from '@/ui/common/button';
import { Form, FormFieldInput } from '@/ui/common/form';
import {
  PendingFieldset,
  PendingFieldsetLink,
} from '@/ui/common/form/pending-fieldset';
import { InputPassword } from '@/ui/common/form/input-password';
import { toast } from '@/ui/hooks/use-toast';
import { TextSeparator } from '@/ui/common/separator';
import { Heading } from './common/heading';
import { LinkPrompt } from './common/link-prompt';
import { GoogleSignInButton, useGoogleSignIn } from './google-sign-in-button';
import { SyncTimeZoneCookie } from './sync-time-zone-cookie';
import { matchFieldErrors } from '@/lib/utils/ui';
import { PUBLIC_ROUTES } from '@/lib/routes';

export function SignInForm() {
  const [isPending, startTransition] = useTransition();
  const [isGooglePending, signInWithGoogle] = useGoogleSignIn();

  const form = useForm<z.infer<typeof SignInSchema>>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: z.infer<typeof SignInSchema>) =>
    startTransition(async () => {
      const result = await authenticate(values);

      if (result?.message) {
        toast({ title: result.message, variant: 'destructive' });
      }
      if (result?.errors) {
        matchFieldErrors<Credentials>(result.errors, form.setError);
      }
    });

  return (
    <div className="flex flex-col gap-6">
      <SyncTimeZoneCookie />
      <Heading title="Welcome back">
        Sign in to see today&apos;s timers.
      </Heading>

      <PendingFieldset
        pending={isPending || isGooglePending}
        className="flex flex-col gap-6"
      >
        <GoogleSignInButton
          loading={isGooglePending}
          onClick={signInWithGoogle}
        />
        <TextSeparator text="or with email" />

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
            <FormFieldInput
              name="password"
              label="Password"
              inputComponent={InputPassword}
              autoComplete="current-password"
              labelAction={
                <PendingFieldsetLink
                  href={PUBLIC_ROUTES.resetPasswordRequest}
                  className="text-sm font-bold text-primary hover:underline"
                >
                  Forgot password?
                </PendingFieldsetLink>
              }
            />
            <Button
              type="submit"
              size="lg"
              className="mt-2 w-full"
              loading={isPending}
            >
              Sign in
            </Button>
          </form>
        </Form>

        <LinkPrompt text="No account yet?" href={PUBLIC_ROUTES.signUp}>
          Sign up
        </LinkPrompt>
      </PendingFieldset>
    </div>
  );
}
