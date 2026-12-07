import { type KeyboardEvent, useEffect, useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PencilSimple, X } from '@phosphor-icons/react';

import { Form, FormFieldInput } from '@/ui/common/form';
import { Button } from '@/ui/common/button';
import { toast } from '@/ui/hooks/use-toast';
import { NameSchema } from '@/lib/validation';
import { updateName } from '@/lib/actions/settings';

type NameValues = z.infer<typeof NameSchema>;

export const NameForm = ({ name }: { name: string }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<NameValues>({
    resolver: zodResolver(NameSchema),
    defaultValues: { name },
  });

  useEffect(() => {
    if (isEditing) form.setFocus('name');
  }, [isEditing, form]);

  const handleCancel = () => {
    form.reset();
    setIsEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') handleCancel();
  };

  const onSubmit = (values: NameValues) =>
    startTransition(async () => {
      const result = await updateName(values.name);

      if (result.ok) {
        form.reset(values);
        setIsEditing(false);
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
          <FormFieldInput
            name="name"
            label="Name"
            placeholder="Add your name"
            autoComplete="name"
            disabled={!isEditing}
            onKeyDown={handleKeyDown}
            {...(!isEditing && { className: 'disabled:cursor-default' })}
          />
        </div>
        {isEditing ? (
          <>
            <Button
              type="submit"
              className="mt-8"
              loading={isPending}
              disabled={!form.formState.isDirty}
            >
              Save
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="mt-8"
              aria-label="Cancel"
              disabled={isPending}
              onClick={handleCancel}
            >
              <X size={16} />
            </Button>
          </>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mt-8"
            aria-label="Edit name"
            onClick={() => setIsEditing(true)}
          >
            <PencilSimple size={16} />
          </Button>
        )}
      </form>
    </Form>
  );
};
