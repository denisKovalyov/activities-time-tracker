import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Form, FormFieldInput } from '@/ui/common/form';
import { Button } from '@/ui/common/button';
import { toast } from '@/ui/hooks/use-toast';
import { NameSchema } from '@/lib/validation';
import { updateName } from '@/lib/actions/settings';

type NameValues = z.infer<typeof NameSchema>;

export const NameForm = ({ name }: { name: string }) => {
  const [isPending, startTransition] = useTransition();

  const form = useForm<NameValues>({
    resolver: zodResolver(NameSchema),
    defaultValues: { name },
  });

  const onSubmit = (values: NameValues) =>
    startTransition(async () => {
      const result = await updateName(values.name);

      if (result.ok) {
        form.reset(values);
        toast({ title: 'Name was saved!', variant: 'success' });
        return;
      }

      const nameError = result.fieldErrors?.name?.[0];
      if (nameError) form.setError('name', { message: nameError });
      else toast({ title: result.message, variant: 'destructive' });
    });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex items-start gap-2"
      >
        <div className="flex-1">
          <FormFieldInput name="name" label="Name" autoComplete="name" />
        </div>
        <Button
          type="submit"
          className="mt-8"
          loading={isPending}
          disabled={!form.formState.isDirty}
        >
          Save
        </Button>
      </form>
    </Form>
  );
};
