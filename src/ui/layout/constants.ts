import { ChartBar, Gear, House } from '@phosphor-icons/react/dist/ssr';

import { PROTECTED_ROUTES } from '@/lib/routes';

export const MENU_ITEMS = [
  {
    text: 'Activities',
    path: PROTECTED_ROUTES.dashboard,
    icon: House,
    order: 2,
  },
  {
    text: 'Statistics',
    path: PROTECTED_ROUTES.statistics,
    icon: ChartBar,
    order: 1,
  },
  { text: 'Settings', path: PROTECTED_ROUTES.settings, icon: Gear, order: 3 },
];
