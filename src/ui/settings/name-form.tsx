import { type KeyboardEvent, useEffect, useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PencilSimple, X } from '@phosphor-icons/react';

import { Form, FormFieldInput } from '@/ui/common/form';
import { Button } from '@/ui/common/button';
import { INPUT_CLASSES } from '@/ui/common/form/input';
import { cn } from '@/lib/utils/common';
import { toast } from '@/ui/hooks/use-toast';
import { matchFieldErrors } from '@/lib/utils/ui';
import { NameSchema } from '@/lib/validation';
import { updateName } from '@/lib/actions/settings';
import { requestFailed } from '@/lib/actions/utils/result';

type NameValues = z.infer<typeof NameSchema>;

export const NameForm = ({ name }: { name: string }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<NameValues>({
    resolver: zodResolver(NameSchema),
    defaultValues: { name },
  });

  const savedName = form.formState.defaultValues?.name || '';
  const showInput = isEditing || !savedName;

  useEffect(() => {
    if (isEditing) form.setFocus('name');
  }, [isEditing, form]);

  const handleCancel = () => {
    if (isPending) return;
    form.reset();
    setIsEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') handleCancel();
  };

  const onSubmit = (values: NameValues) =>
    startTransition(async () => {
      const result = await updateName(values.name).catch(() => requestFailed());

      if (result.ok) {
        form.reset(values);
        setIsEditing(false);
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
            onKeyDown={handleKeyDown}
            readOnly={isPending}
            renderCustomInput={
              showInput
                ? undefined
                : () => (
                    <div
                      className={cn(INPUT_CLASSES, 'items-center opacity-50')}
                    >
                      <span className="truncate">{savedName}</span>
                    </div>
                  )
            }
          />
        </div>
        {showInput ? (
          <>
            <Button
              type="submit"
              className="mt-[22px] h-11"
              loading={isPending}
              disabled={!form.formState.isDirty}
            >
              Save
            </Button>
            {savedName && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="mt-[22px] h-11 w-11 rounded-xl"
                aria-label="Cancel"
                disabled={isPending}
                onClick={handleCancel}
              >
                <X size={16} />
              </Button>
            )}
          </>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mt-[22px] h-11 w-11 rounded-xl"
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
