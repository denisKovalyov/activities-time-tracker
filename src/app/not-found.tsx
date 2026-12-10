'use client';

import Error from 'next/error';
import { CloudX } from '@phosphor-icons/react';
import { cn } from '@/lib/utils/common';

const PAGE_CLASSES = cn(
  'flex h-screen w-full flex-col items-center justify-center text-primary',
  '[&>div]:!h-auto',
);

export default function NotFound() {
  return (
    <div className={PAGE_CLASSES}>
      <CloudX className="h-auto w-28" weight="duotone" />
      <Error statusCode={404} />
    </div>
  );
}
