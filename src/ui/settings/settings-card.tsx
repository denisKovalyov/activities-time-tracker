import type { ReactNode } from 'react';

import { Card } from '@/ui/common/card';
import { cn } from '@/lib/utils/common';

export const SETTINGS_ROW_CLASSES = cn(
  'grid gap-1.5',
  'sm:grid-cols-[160px_minmax(0,1fr)] sm:items-center sm:gap-4',
);

export const SettingsCard = ({
  title,
  description,
  aside,
  className,
  children,
}: {
  title: string;
  description?: ReactNode;
  aside?: ReactNode;
  className?: string;
  children?: ReactNode;
}) => (
  <Card className={cn('flex flex-col gap-5 p-5 sm:px-7 sm:py-6', className)}>
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-lg font-extrabold leading-tight">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {aside}
    </div>
    {children}
  </Card>
);

export const SettingsRow = ({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) => (
  <div className={SETTINGS_ROW_CLASSES}>
    <div className="text-muted-foreground">{label}</div>
    <div className="min-w-0">{children}</div>
  </div>
);
