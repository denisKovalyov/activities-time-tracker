import { describe, it, expect } from 'vitest';

import {
  getActivityColorVars,
  getActivityIconColor,
  contrastRatio,
  mixColors,
} from '../activity-color';

const DARK_CARD = '#132A33';
const LIGHT_CARD = '#FFFFFF';
const INK = '#0B1A21';

describe('activity-color', () => {
  describe('contrastRatio', () => {
    it('is 21 for black on white and 1 for equal colours', () => {
      expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21);
      expect(contrastRatio('#F5B841', '#F5B841')).toBe(1);
    });

    it('does not depend on the order or the "#"', () => {
      expect(contrastRatio('EF5B3A', '132a33')).toBe(
        contrastRatio('#132A33', '#EF5B3A'),
      );
    });
  });

  describe('mixColors', () => {
    it('returns the ends at 0 and 1 and the middle at 0.5', () => {
      expect(mixColors('000000', 'FFFFFF', 0)).toBe('#000000');
      expect(mixColors('000000', 'FFFFFF', 1)).toBe('#FFFFFF');
      expect(mixColors('000000', 'FFFFFF', 0.5)).toBe('#808080');
    });
  });

  describe('getActivityIconColor', () => {
    it('keeps a colour that has enough contrast with the card', () => {
      expect(getActivityIconColor('F5B841', 'dark')).toBe('#F5B841');
      expect(getActivityIconColor('2d3c92', 'light')).toBe('#2D3C92');
    });

    it('uses the text colour for a dark colour in the dark theme', () => {
      expect(getActivityIconColor('2D3C92', 'dark')).toBe('#E6EEF0');
    });

    it('darkens a light colour in the light theme just enough', () => {
      const color = 'F7E36B';
      const icon = getActivityIconColor(color, 'light');

      expect(contrastRatio(icon, LIGHT_CARD)).toBeGreaterThanOrEqual(3);
      expect(icon).not.toBe(`#${color}`);

      const amounts = Array.from({ length: 20 }, (_, i) => (i + 1) / 20);
      const firstEnough = amounts.find(
        (amount) =>
          contrastRatio(mixColors(color, INK, amount), LIGHT_CARD) >= 3,
      );
      expect(icon).toBe(mixColors(color, INK, firstEnough!));
    });

    it('always gives at least 3:1 with the card', () => {
      for (const color of ['FFFFFF', '000000', '9DB5BC', '132A33', 'F2A3B3']) {
        expect(
          contrastRatio(getActivityIconColor(color, 'dark'), DARK_CARD),
        ).toBeGreaterThanOrEqual(3);
        expect(
          contrastRatio(getActivityIconColor(color, 'light'), LIGHT_CARD),
        ).toBeGreaterThanOrEqual(3);
      }
    });
  });

  describe('getActivityColorVars', () => {
    it('gives tile, ring and icon colours for both themes', () => {
      expect(getActivityColorVars('7fd1a8')).toEqual({
        '--activity-tile-dark': '#7FD1A82E',
        '--activity-ring-dark': '#7FD1A855',
        '--activity-icon-dark': '#7FD1A8',
        '--activity-tile-light': '#7FD1A866',
        '--activity-ring-light': '#7FD1A8B8',
        '--activity-icon-light': getActivityIconColor('7FD1A8', 'light'),
      });
    });
  });
});
