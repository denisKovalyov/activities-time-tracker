import { type KeyboardEvent, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/ui/common/form/form';
import { Input } from '@/ui/common/form/input';
import { PendingFieldset } from '@/ui/common/form/pending-fieldset';
import { Button } from '@/ui/common/button';
import { toast } from '@/ui/hooks/use-toast';
import { matchFieldErrors } from '@/lib/utils/ui';
import { NAME_MAX_LENGTH, NameSchema } from '@/lib/validation';
import { updateName } from '@/lib/actions/settings';
import { requestFailed } from '@/lib/actions/utils/result';
import { SETTINGS_ROW_CLASSES } from '@/ui/settings/settings-card';

type NameValues = z.infer<typeof NameSchema>;

const LABEL_CLASSES =
  'text-base font-normal leading-normal text-muted-foreground';

export const NameForm = ({ name }: { name: string }) => {
  const [isPending, startTransition] = useTransition();

  const form = useForm<NameValues>({
    resolver: zodResolver(
      z.object({
        name: z.string().trim(),
      }),
    ),
    defaultValues: { name },
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') form.reset();
  };

  const onSubmit = (values: NameValues) =>
    startTransition(async () => {
      const result = await updateName(values.name).catch(() => requestFailed());

      if (result.ok) {
        form.reset(values);
        toast({ title: 'Name was saved!', variant: 'success' });
        return;
      }

      if (result.fieldErrors) {
        matchFieldErrors<NameValues>(result.fieldErrors, form.setError);
      } else {
        toast({ title: result.message, variant: 'destructive' });
      }
    });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <PendingFieldset pending={isPending}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className={SETTINGS_ROW_CLASSES}>
                <FormLabel className={LABEL_CLASSES}>Name</FormLabel>
                <div className="flex min-w-0 flex-col gap-2">
                  <div className="flex gap-2">
                    <FormControl>
                      <Input
                        placeholder="Add your name"
                        autoComplete="name"
                        // maxLength={NAME_MAX_LENGTH}
                        className="max-w-xs"
                        onKeyDown={handleKeyDown}
                        {...field}
                      />
                    </FormControl>
                    <Button
                      type="submit"
                      className="h-11"
                      loading={isPending}
                      disabled={!form.formState.isDirty}
                    >
                      Save
                    </Button>
                  </div>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
        </PendingFieldset>
      </form>
    </Form>
  );
};
