'use client';

import { AppError } from '@/ui/layout/app-error';

export default function RootError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <AppError onRetry={retry} />;
}
