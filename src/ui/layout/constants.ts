import { ChartBar, GearSix, Timer } from '@phosphor-icons/react/dist/ssr';

import { PROTECTED_ROUTES } from '@/lib/routes';

export const MENU_ITEMS = [
  { text: 'Dashboard', path: PROTECTED_ROUTES.dashboard, icon: Timer },
  { text: 'Statistics', path: PROTECTED_ROUTES.statistics, icon: ChartBar },
  { text: 'Settings', path: PROTECTED_ROUTES.settings, icon: GearSix },
];
