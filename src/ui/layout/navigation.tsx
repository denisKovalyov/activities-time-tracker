'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { MENU_ITEMS } from '@/ui/layout/constants';
import { cn } from '@/lib/utils/common';

const SIDEBAR_LINK_CLASSES = cn(
  'flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold',
  'text-muted-foreground transition-colors',
  'hover:text-foreground focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-ring',
);
const BOTTOM_NAV_CLASSES =
  'flex border-t bg-card pb-[max(0.875rem,env(safe-area-inset-bottom))]';
const BOTTOM_LINK_CLASSES = cn(
  'flex flex-1 flex-col items-center gap-1 pb-1.5 pt-2.5 text-xs font-semibold',
  'text-muted-foreground transition-colors',
  'hover:text-foreground focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-inset focus-visible:ring-ring',
);

export const SidebarNavigation = () => {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {MENU_ITEMS.map(({ text, path, icon: Icon }) => {
        const active = pathname === path;

        return (
          <Link
            key={path}
            href={path}
            aria-current={active ? 'page' : undefined}
            className={cn(SIDEBAR_LINK_CLASSES, {
              'bg-active text-foreground': active,
            })}
          >
            <Icon size={20} />
            {text}
          </Link>
        );
      })}
    </nav>
  );
};

export const BottomNavigation = () => {
  const pathname = usePathname();

  return (
    <nav className={BOTTOM_NAV_CLASSES}>
      {MENU_ITEMS.map(({ text, path, icon: Icon }) => {
        const active = pathname === path;

        return (
          <Link
            key={path}
            href={path}
            aria-current={active ? 'page' : undefined}
            className={cn(BOTTOM_LINK_CLASSES, {
              'text-primary hover:text-primary': active,
            })}
          >
            <Icon size={22} />
            {text}
          </Link>
        );
      })}
    </nav>
  );
};
