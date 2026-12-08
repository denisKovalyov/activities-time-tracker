import type { CSSProperties } from 'react';

import type { Activity } from '@/lib/types';

// With the tile colours computed on the server (getActivityColorVars)
export type DashboardActivity = Activity & { colorVars: CSSProperties };
