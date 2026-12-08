'use client';

import { useState } from 'react';
import { FormFieldInput } from '@/ui/common/form';
import { useFormContext, useWatch } from 'react-hook-form';
import { PasswordTooltip } from './password-tooltip';
import { InputPassword } from '@/ui/common/form/input-password';
import {
  ASCII_ERROR,
  ASCII_REQUIREMENT,
  validatePassword,
} from '@/lib/validation';

export function PasswordField({
  name = 'password',
  label = 'Password',
}: {
  name?: string;
  label?: string;
}) {
  const [showTooltip, setShowTooltip] = useState(false);

  const {
    control,
    formState: { errors },
  } = useFormContext();

  const password = useWatch({ control, name });

  const requirements = validatePassword(password) || [];

  const passwordRequirements = (
    <PasswordTooltip
      requirements={requirements}
      markAsError={Boolean(errors[name])}
    />
  );

  const handlePasswordFocus = () => setShowTooltip(true);
  const handlePasswordBlur = () => setShowTooltip(false);

  return (
    <FormFieldInput
      name={name}
      label={label}
      inputComponent={InputPassword}
      autoComplete="new-password"
      onFocus={handlePasswordFocus}
      onBlur={handlePasswordBlur}
      showTooltip={showTooltip}
      tooltipContent={passwordRequirements}
      message={requirements.includes(ASCII_REQUIREMENT) && ASCII_ERROR}
    />
  );
}
