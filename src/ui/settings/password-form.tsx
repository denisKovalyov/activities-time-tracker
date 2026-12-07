import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Form, FormFieldInput } from '@/ui/common/form';
import { InputPassword } from '@/ui/common/form/input-password';
import { PasswordField } from '@/ui/auth/password-field';
import { Button } from '@/ui/common/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/ui/common/card';
import { toast } from '@/ui/hooks/use-toast';
import { ChangePasswordSchema } from '@/lib/validation';
import { changePassword } from '@/lib/actions/settings';

type PasswordValues = z.infer<typeof ChangePasswordSchema>;

const FIELDS = ['currentPassword', 'password'] as const;

export const PasswordForm = ({
  email,
  hasPassword,
}: {
  email?: string;
  hasPassword: boolean;
}) => {
  const [isPending, startTransition] = useTransition();

  const form = useForm<PasswordValues>({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: { currentPassword: '', password: '' },
  });

  const onSubmit = (values: PasswordValues) =>
    startTransition(async () => {
      const result = await changePassword(values);

      if (result.ok) {
        form.reset();
        toast({
          title: hasPassword ? 'Password was changed!' : 'Password was set!',
          variant: 'success',
        });
        return;
      }

      const fieldErrors = FIELDS.filter(
        (field) => result.fieldErrors?.[field]?.length,
      );
      fieldErrors.forEach((field) =>
        form.setError(field, { message: result.fieldErrors?.[field]?.[0] }),
      );
      if (!fieldErrors.length) {
        toast({ title: result.message, variant: 'destructive' });
      }
    });

  return (
    <Card>
      <CardHeader>
        <CardDescription>
          {hasPassword
            ? 'Change the password you sign in with'
            : 'Set a password to sign in with your email too, not only with Google'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="max-w-sm space-y-4"
          >
            <input
              type="email"
              autoComplete="username"
              value={email ?? ''}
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
            <PasswordField label="New password" />
            <Button type="submit" loading={isPending}>
              {hasPassword ? 'Change password' : 'Set password'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
