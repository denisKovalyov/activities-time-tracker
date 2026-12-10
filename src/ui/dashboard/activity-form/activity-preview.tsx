import { useMemo } from 'react';

import { ActivityTile } from '@/ui/common/activity-tile';
import { useCalculateTimeValues } from '@/ui/hooks/use-calculate-time-values';
import { useActivitySeconds } from '@/ui/timer/timer-provider';
import { getActivityColorVars } from '@/lib/utils/activity-color';
import { cn } from '@/lib/utils/common';

const PREVIEW_CLASSES =
  'flex items-center gap-3.5 rounded-2xl border bg-background p-3.5';

// How the activity will look on the dashboard, updated while editing
export const ActivityPreview = ({
  activityId,
  name,
  icon,
  color,
}: {
  activityId: string | null;
  name: string;
  icon: string;
  color: string;
}) => {
  const [h, m, s] = useCalculateTimeValues(
    useActivitySeconds(activityId || ''),
  );
  const colorVars = useMemo(
    () => getActivityColorVars(color.length === 6 ? color : '9DB5BC'),
    [color],
  );

  return (
    <div className={PREVIEW_CLASSES}>
      <ActivityTile
        icon={icon}
        colorVars={colorVars}
        iconSize={30}
        className="h-[52px] w-[52px] rounded-[15px]"
      />
      <span
        className={cn(
          'min-w-0 flex-1 truncate text-[17px] font-bold',
          !name && 'text-muted-foreground',
        )}
      >
        {name || 'New activity'}
      </span>
      <span
        className="text-[22px] font-light tabular-nums text-muted-foreground"
        suppressHydrationWarning
      >
        {`${h}:${m}:${s}`}
      </span>
    </div>
  );
};
