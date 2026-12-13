'use client';

import { PageError } from '@/ui/layout/page-error';

export default function ContentError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <PageError onRetry={retry} />;
}
