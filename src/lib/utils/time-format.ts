const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

type DurationOptions = { compact?: boolean; withSeconds?: boolean };

const UNITS = { h: ' h', min: ' min', sec: ' sec' };
const COMPACT_UNITS = { h: 'h', min: 'm', sec: 's' };

const pad = (value: number) => String(value).padStart(2, '0');

// Rounds down: seconds under a minute (under an hour withSeconds), whole
// minutes from there
export const roundDuration = (
  seconds: number,
  { withSeconds = false }: DurationOptions = {},
) =>
  seconds < (withSeconds ? HOUR : MINUTE)
    ? Math.floor(seconds)
    : Math.floor(seconds / MINUTE) * MINUTE;

// "12 sec", "5 min", "1 h 05 min"; withSeconds: "5 min 07 sec" under an hour;
// compact, for narrow columns: "12s", "5m", "1h 05m"
export const formatDuration = (
  seconds: number,
  { compact = false, withSeconds = false }: DurationOptions = {},
) => {
  const { h, min, sec } = compact ? COMPACT_UNITS : UNITS;
  const rounded = roundDuration(seconds, { withSeconds });
  const minutes = Math.floor(rounded / MINUTE);
  const hours = Math.floor(minutes / 60);

  if (seconds > 0 && seconds < MINUTE) return `${rounded}${sec}`;
  if (withSeconds && seconds > 0 && seconds < HOUR) {
    return `${minutes}${min} ${pad(rounded % MINUTE)}${sec}`;
  }
  if (!hours) return `${minutes}${min}`;
  return `${hours}${h} ${pad(minutes % 60)}${min}`;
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
