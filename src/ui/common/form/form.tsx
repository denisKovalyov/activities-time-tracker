import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { Slot } from '@radix-ui/react-slot';
import { Label } from '@/ui/common/form/label';
import { WarningCircle } from '@phosphor-icons/react';
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  SubmitHandler,
  UseFormReturn,
  useFormContext,
} from 'react-hook-form';
import { cn } from '@/lib/utils/common';
import { useId, useState } from 'react';

// Stays in the DOM, collapsed to zero height, so it can animate open and
// closed; while collapsed, -mt-2 cancels the gap above it in its FormItem
const MESSAGE_CLASSES = cn(
  '-mt-2 grid grid-rows-[0fr] opacity-0',
  'transition-[grid-template-rows,opacity] duration-200 ease-in-out',
  'motion-reduce:transition-none',
  'data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100',
);

const Form = <TFieldValues extends FieldValues>({
  form,
  onSubmit,
  ...props
}: Omit<React.ComponentProps<'form'>, 'onSubmit'> & {
  form: UseFormReturn<TFieldValues>;
  onSubmit: SubmitHandler<TFieldValues>;
}) => (
  <FormProvider {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} {...props} />
  </FormProvider>
);

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue,
);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error('useFormField should be used within <FormField>');
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue,
);

const FormItem = ({ className, ...props }: React.ComponentProps<'div'>) => {
  const id = useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div className={cn('flex flex-col gap-2', className)} {...props} />
    </FormItemContext.Provider>
  );
};

const FormLabel = ({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) => {
  const { formItemId } = useFormField();

  return <Label className={className} htmlFor={formItemId} {...props} />;
};

const FormControl = (props: React.ComponentProps<typeof Slot>) => {
  const { error, formItemId, formDescriptionId, formMessageId } =
    useFormField();

  return (
    <Slot
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  );
};

const FormDescription = ({
  className,
  ...props
}: React.ComponentProps<'p'>) => {
  const { formDescriptionId } = useFormField();

  return (
    <p
      id={formDescriptionId}
      className={cn('text-[0.8rem] text-muted-foreground', className)}
      {...props}
    />
  );
};

const FormMessage = ({ className }: { className?: string }) => {
  const { error, formMessageId } = useFormField();
  const message = error?.message;
  // The last message stays while the block closes
  const [shownMessage, setShownMessage] = useState(message);

  if (message && message !== shownMessage) setShownMessage(message);

  return (
    <div
      data-open={Boolean(message)}
      aria-hidden={!message}
      className={cn(MESSAGE_CLASSES, className)}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="flex items-center pt-2 text-destructive">
          <WarningCircle
            weight="duotone"
            size="16"
            className="mr-1 flex-none"
          />
          <p
            id={formMessageId}
            className="text-[0.8rem] font-medium leading-tight"
          >
            {shownMessage}
          </p>
        </div>
      </div>
    </div>
  );
};

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};
