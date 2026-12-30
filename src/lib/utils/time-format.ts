const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export type DurationOptions = { compact?: boolean; withSeconds?: boolean };

const pad = (value: number) => String(value).padStart(2, '0');

// Drops what the label doesn't show: keeps whole seconds under a minute (under
// an hour with the withSeconds flag), otherwise only whole minutes
export const roundDuration = (
  seconds: number,
  { withSeconds = false }: DurationOptions = {},
) =>
  seconds < (withSeconds ? HOUR : MINUTE)
    ? Math.floor(seconds)
    : Math.floor(seconds / MINUTE) * MINUTE;

// "12 sec", "5 min", "1 h 05 min"; withSeconds: "5 min 07 sec" under an hour;
// compact shortens two units, for narrow places: "1h 05m", "5m 07s"
export const formatDuration = (
  seconds: number,
  { compact = false, withSeconds = false }: DurationOptions = {},
) => {
  const rounded = roundDuration(seconds, { withSeconds });
  const minutes = Math.floor(rounded / MINUTE);
  const hours = Math.floor(minutes / 60);

  if (seconds > 0 && seconds < MINUTE) return `${rounded} sec`;
  if (withSeconds && seconds > 0 && seconds < HOUR) {
    const rest = pad(rounded % MINUTE);
    return compact ? `${minutes}m ${rest}s` : `${minutes} min ${rest} sec`;
  }
  if (!hours) return `${minutes} min`;
  return compact
    ? `${hours}h ${pad(minutes % 60)}m`
    : `${hours} h ${pad(minutes % 60)} min`;
};

// "just now", "N min ago", "N h ago", "N days ago"; rounded down
export const formatTimeAgo = (ms: number) => {
  const seconds = Math.max(0, ms / 1000);

  if (seconds < MINUTE) return 'just now';
  if (seconds < HOUR) return `${Math.floor(seconds / MINUTE)} min ago`;
  if (seconds < DAY) return `${Math.floor(seconds / HOUR)} h ago`;

  const days = Math.floor(seconds / DAY);
  return days === 1 ? 'yesterday' : `${days} days ago`;
};
