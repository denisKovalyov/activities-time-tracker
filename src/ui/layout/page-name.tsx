'use client';

import { usePathname } from 'next/navigation';

import { MENU_ITEMS } from '@/ui/layout/constants';

// The page name in the phone header; pages have their own headings
export const PageName = ({ className }: { className?: string }) => {
  const pathname = usePathname();
  const page = MENU_ITEMS.find(({ path }) => path === pathname);

  return (
    <span aria-hidden="true" className={className}>
      {page?.text}
    </span>
  );
};
