import { ChartBar, Gear, House } from '@phosphor-icons/react/dist/ssr';

import { ROUTES } from '@/lib/routes';

export const MENU_ITEMS = [
  { text: 'Activities', path: ROUTES.dashboard, icon: House, order: 2 },
  { text: 'Statistics', path: ROUTES.statistics, icon: ChartBar, order: 1 },
  { text: 'Settings', path: ROUTES.settings, icon: Gear, order: 3 },
];
