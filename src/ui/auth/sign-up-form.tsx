'use client';

import { useTransition } from 'react';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Credentials } from '@/lib/types';
import { SignUpSchema } from '@/lib/validation';
import { signUp } from '@/lib/actions/auth/sign-up';
import { Button } from '@/ui/common/button';
import { Form, FormFieldInput } from '@/ui/common/form';
import { PendingFieldset } from '@/ui/common/form/pending-fieldset';
import { toast } from '@/ui/hooks/use-toast';
import { TextSeparator } from '@/ui/common/separator';
import { PasswordField } from './password-field';
import { Heading } from './common/heading';
import { LinkPrompt } from './common/link-prompt';
import { GoogleSignInButton, useGoogleSignIn } from './google-sign-in-button';
import { SyncTimeZoneCookie } from './sync-time-zone-cookie';
import { matchFieldErrors } from '@/lib/utils/ui';
import { PUBLIC_ROUTES } from '@/lib/routes';

export function SignUpForm() {
  const [isPending, startTransition] = useTransition();
  const [isGooglePending, signInWithGoogle] = useGoogleSignIn();

  const form = useForm<z.infer<typeof SignUpSchema>>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: z.infer<typeof SignUpSchema>) =>
    startTransition(async () => {
      const result = await signUp(values);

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
      <Heading title="Create your account">
        Start tracking where your hours go.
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
            <PasswordField />
            <Button
              type="submit"
              size="lg"
              className="mt-2 w-full"
              loading={isPending}
            >
              Sign up
            </Button>
          </form>
        </Form>

        <div className="flex flex-col gap-3">
          <p className="text-center text-sm text-muted-foreground">
            By signing up, you accept our{' '}
            <Link
              href={PUBLIC_ROUTES.privacyPolicy}
              target="_blank"
              className="font-bold text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <LinkPrompt
            text="Already have an account?"
            href={PUBLIC_ROUTES.signIn}
          >
            Sign in
          </LinkPrompt>
        </div>
      </PendingFieldset>
    </div>
  );
}
