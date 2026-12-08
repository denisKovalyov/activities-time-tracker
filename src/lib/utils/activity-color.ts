import type { CSSProperties } from 'react';

export type Theme = 'dark' | 'light';

const CARD: Record<Theme, string> = { dark: '#132A33', light: '#FFFFFF' };
const DARK_TEXT = '#E6EEF0';
const INK = '#0B1A21';
const MIN_CONTRAST = 3;
const MIX_STEP = 0.05;

const TILE_ALPHA: Record<Theme, string> = { dark: '2E', light: '66' };
const RING_ALPHA: Record<Theme, string> = { dark: '55', light: 'B8' };

const toHex = (color: string) => `#${color.replace(/^#/, '').toUpperCase()}`;

const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const linear = (channel: number) => {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const [r, g, b] = channels(hex).map(linear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contrastRatio(a: string, b: string) {
  const [x, y] = [luminance(toHex(a)), luminance(toHex(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

export function mixColors(from: string, to: string, amount: number) {
  const target = channels(toHex(to));
  return `#${channels(toHex(from))
    .map((c, i) =>
      Math.round(c + (target[i] - c) * amount)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
    .toUpperCase()}`;
}

export function getActivityIconColor(color: string, theme: Theme) {
  const hex = toHex(color);
  const card = CARD[theme];

  if (contrastRatio(hex, card) >= MIN_CONTRAST) return hex;
  if (theme === 'dark') return DARK_TEXT;

  let amount = 0;
  let shade = hex;
  while (contrastRatio(shade, card) < MIN_CONTRAST && amount < 1) {
    amount = Math.min(1, amount + MIX_STEP);
    shade = mixColors(hex, INK, amount);
  }
  return shade;
}

// CSS variables for both themes, so the server can render them before the
// client knows the theme
export function getActivityColorVars(color: string) {
  const hex = toHex(color);
  const vars: Record<string, string> = {};

  for (const theme of ['dark', 'light'] as const) {
    vars[`--activity-tile-${theme}`] = hex + TILE_ALPHA[theme];
    vars[`--activity-ring-${theme}`] = hex + RING_ALPHA[theme];
    vars[`--activity-icon-${theme}`] = getActivityIconColor(hex, theme);
  }
  return vars as CSSProperties;
}
