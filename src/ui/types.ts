import type { CSSProperties } from 'react';

import type { Activity } from '@/lib/types';

// An activity with its tile colours, computed on the server
// (getActivityColorVars)
export type ActivityView = Activity & { colorVars: CSSProperties };
