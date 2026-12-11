'use client';

import {
  HTMLInputTypeAttribute,
  ReactNode,
  ElementType,
  KeyboardEvent,
  FocusEvent,
} from 'react';
import { clsx } from 'clsx';
import { ControllerRenderProps, useFormContext } from 'react-hook-form';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from '@/ui/common/form/form';
import { Input, InputProps } from '@/ui/common/form/input';
import { TooltipWrapper } from '@/ui/common/tooltip';

const INPUT_ERROR_CLASSES =
  'border-destructive [&+button>svg]:text-destructive [&>svg]:text-destructive';

export interface FormFieldInputProps extends InputProps {
  name: string;
  label: string;
  labelAction?: ReactNode;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  description?: ReactNode;
  showTooltip?: boolean;
  inputComponent?: ElementType;
  renderCustomInput?: (className: string) => ReactNode;
  inputProps?: { [key: string]: unknown };
  tooltipContent?: ReactNode;
  allowedSymbols?: RegExp;
}

export const FormFieldInput = ({
  name,
  label,
  labelAction,
  placeholder = '',
  type = 'text',
  description,
  showTooltip = false,
  inputComponent: InputComponent = Input,
  renderCustomInput,
  tooltipContent,
  allowedSymbols,
  inputProps = {},
  onBlur,
  ...props
}: FormFieldInputProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const hasError = name in errors;

  const inputClassName = clsx({ [INPUT_ERROR_CLASSES]: hasError });

  const renderInput = (field: ControllerRenderProps) => {
    const input = renderCustomInput ? (
      renderCustomInput(inputClassName)
    ) : (
      <InputComponent
        className={inputClassName}
        placeholder={placeholder}
        type={type}
        onKeyDown={
          allowedSymbols
            ? (e: KeyboardEvent<HTMLInputElement>) => {
                if (e.key.length > 1 || e.metaKey || e.ctrlKey || e.altKey)
                  return;
                if (!allowedSymbols.test(e.key)) e.preventDefault();
              }
            : undefined
        }
        {...field}
        onBlur={(e: FocusEvent<HTMLInputElement>) => {
          field.onBlur();
          onBlur?.(e);
        }}
        {...props}
        {...inputProps}
      />
    );

    return tooltipContent ? (
      <TooltipWrapper
        show={showTooltip}
        trigger={input}
        content={tooltipContent}
        offset={12}
      />
    ) : (
      input
    );
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {labelAction ? (
            <div className="flex items-baseline justify-between gap-3">
              <FormLabel>{label}</FormLabel>
              {labelAction}
            </div>
          ) : (
            <FormLabel>{label}</FormLabel>
          )}
          <FormControl>{renderInput(field)}</FormControl>
          <FormMessage />
          {description && <FormDescription>{description}</FormDescription>}
        </FormItem>
      )}
    />
  );
};
