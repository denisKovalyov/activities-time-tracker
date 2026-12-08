const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// "1 h 05 min", or "5 min" under an hour; rounded down
export const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / MINUTE);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return hours
    ? `${hours} h ${String(rest).padStart(2, '0')} min`
    : `${rest} min`;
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
