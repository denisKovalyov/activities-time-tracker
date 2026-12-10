import type { CSSProperties } from 'react';

import { Icon } from '@/ui/common/icon';
import { cn } from '@/lib/utils/common';

const TILE_CLASSES = cn(
  'flex flex-none items-center justify-center bg-[--activity-tile-light]',
  'text-[--activity-icon-light]',
  'shadow-[inset_0_0_0_1px_var(--activity-ring-light)]',
  'dark:bg-[--activity-tile-dark] dark:text-[--activity-icon-dark]',
  'dark:shadow-[inset_0_0_0_1px_var(--activity-ring-dark)]',
);

// `colorVars` come from `getActivityColorVars`, computed on the server
export const ActivityTile = ({
  icon,
  colorVars,
  iconSize,
  className,
}: {
  icon: string;
  colorVars: CSSProperties;
  iconSize: number;
  className?: string;
}) => (
  <span style={colorVars} className={cn(TILE_CLASSES, className)}>
    <Icon name={icon} size={iconSize} />
  </span>
);
