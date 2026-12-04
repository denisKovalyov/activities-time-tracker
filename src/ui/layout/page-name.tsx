'use client';

import { usePathname } from 'next/navigation';

import { MENU_ITEMS } from '@/ui/layout/constants';

export const PageName = () => {
  const pathname = usePathname();
  const page = MENU_ITEMS.find(({ path }) => path === pathname);

  return <h1>{page?.text}</h1>;
};
