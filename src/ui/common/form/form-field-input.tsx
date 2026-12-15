'use client';

import {
  HTMLInputTypeAttribute,
  ReactNode,
  ElementType,
  KeyboardEvent,
  FocusEvent,
} from 'react';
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

export interface FormFieldInputProps extends InputProps {
  name: string;
  label: string;
  labelAction?: ReactNode;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  description?: ReactNode;
  showTooltip?: boolean;
  inputComponent?: ElementType;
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
  tooltipContent,
  allowedSymbols,
  inputProps = {},
  onBlur,
  ...props
}: FormFieldInputProps) => {
  const { control } = useFormContext();

  // FormControl wraps the input itself, so its id and aria attributes don't
  // stop at the tooltip
  const renderInput = (field: ControllerRenderProps) => {
    const input = (
      <FormControl>
        <InputComponent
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
      </FormControl>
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
          {renderInput(field)}
          <FormMessage />
          {description && <FormDescription>{description}</FormDescription>}
        </FormItem>
      )}
    />
  );
};
