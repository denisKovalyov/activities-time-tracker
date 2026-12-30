const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

type DurationOptions = { short?: boolean; withSeconds?: boolean };

const pad = (value: number) => String(value).padStart(2, '0');

// The seconds that formatDuration shows: exact seconds under a minute, or
// under an hour withSeconds; whole minutes otherwise
export const roundDuration = (
  seconds: number,
  { withSeconds = false }: DurationOptions = {},
) =>
  seconds < (withSeconds ? HOUR : MINUTE)
    ? Math.floor(seconds)
    : Math.floor(seconds / MINUTE) * MINUTE;

// "12 sec", "5 min", "1 h 05 min"; withSeconds: "5 min 07 sec" under an hour;
// short: "1 h 05" for narrow columns
export const formatDuration = (
  seconds: number,
  { short = false, withSeconds = false }: DurationOptions = {},
) => {
  const rounded = roundDuration(seconds, { withSeconds });
  if (seconds > 0 && seconds < MINUTE) return `${rounded} sec`;
  if (withSeconds && seconds > 0 && seconds < HOUR) {
    return `${Math.floor(rounded / MINUTE)} min ${pad(rounded % MINUTE)} sec`;
  }

  const minutes = rounded / MINUTE;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  if (!hours) return `${rest} min`;
  const time = `${hours} h ${pad(rest)}`;
  return short ? time : `${time} min`;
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
