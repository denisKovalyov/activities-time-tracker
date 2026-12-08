'use client';

import { usePathname } from 'next/navigation';

import { MENU_ITEMS } from '@/ui/layout/constants';

export const PageName = ({ className }: { className?: string }) => {
  const pathname = usePathname();
  const page = MENU_ITEMS.find(({ path }) => path === pathname);

  return <h1 className={className}>{page?.text}</h1>;
};
