import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Form, FormFieldInput } from '@/ui/common/form';
import { InputPassword } from '@/ui/common/form/input-password';
import { PasswordField } from '@/ui/auth/password-field';
import { Button } from '@/ui/common/button';
import { SettingsCard } from '@/ui/settings/settings-card';
import { toast } from '@/ui/hooks/use-toast';
import { matchFieldErrors } from '@/lib/utils/ui';
import {
  ChangePasswordSchema,
  ChangePasswordWithCurrentSchema,
} from '@/lib/validation';
import { changePassword } from '@/lib/actions/settings';
import { requestFailed } from '@/lib/actions/utils/result';
import { PendingFieldset } from '@/ui/common/form/pending-fieldset';

type PasswordValues = z.infer<typeof ChangePasswordSchema>;

export const PasswordForm = ({
  email,
  hasPassword,
}: {
  email: string;
  hasPassword: boolean;
}) => {
  const [isPending, startTransition] = useTransition();

  const form = useForm<PasswordValues>({
    resolver: zodResolver(
      hasPassword ? ChangePasswordWithCurrentSchema : ChangePasswordSchema,
    ),
    defaultValues: { currentPassword: '', newPassword: '' },
  });

  const onSubmit = (values: PasswordValues) =>
    startTransition(async () => {
      const result = await changePassword(values).catch(() => requestFailed());

      if (result.ok) {
        form.reset();
        toast({
          title: hasPassword ? 'Password was changed!' : 'Password was set!',
          variant: 'success',
        });
        return;
      }

      // The current password field is hidden if the password was set after
      // the page loaded, e.g. in another tab
      const hiddenError =
        !hasPassword && result.fieldErrors?.currentPassword?.[0];

      if (result.fieldErrors && !hiddenError) {
        matchFieldErrors<PasswordValues>(result.fieldErrors, form.setError);
      } else {
        toast({ title: hiddenError || result.message, variant: 'destructive' });
      }
    });

  return (
    <SettingsCard
      title="Password"
      description={
        hasPassword
          ? 'Change the password you sign in with.'
          : 'Set a password to sign in with your email too, not only with Google.'
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <PendingFieldset
            pending={isPending}
            className="flex max-w-[360px] flex-col gap-4"
          >
            <input
              type="email"
              autoComplete="username"
              value={email}
              readOnly
              hidden
            />
            {hasPassword && (
              <FormFieldInput
                name="currentPassword"
                label="Current password"
                inputComponent={InputPassword}
                autoComplete="current-password"
              />
            )}
            <PasswordField name="newPassword" label="New password" />
            <Button
              type="submit"
              className="mt-1 self-start"
              loading={isPending}
            >
              {hasPassword ? 'Change password' : 'Set password'}
            </Button>
          </PendingFieldset>
        </form>
      </Form>
    </SettingsCard>
  );
};
