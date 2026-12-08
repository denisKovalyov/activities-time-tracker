'use client';

import * as React from 'react';
import { useState } from 'react';
import { Input, type InputProps } from './input';
import { Button } from '@/ui/common/button';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import { cn } from '@/lib/utils/common';

const InputPassword = ({ className, ...props }: InputProps) => {
  const [isVisible, setIsVisible] = useState(false);

  const togglePasswordVisibility = () => setIsVisible((state) => !state);
  const Icon = isVisible ? EyeSlash : Eye;

  return (
    <div className="relative">
      <Input
        className={cn('pr-11', className)}
        {...props}
        type={isVisible ? 'text' : 'password'}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute right-1 top-1"
        onClick={togglePasswordVisibility}
      >
        <Icon weight="duotone" size="16" />
      </Button>
    </div>
  );
};

export { InputPassword };
