import { describe, it, expect } from 'vitest';

import { formatDuration, formatTimeAgo, roundDuration } from '../time-format';

const MINUTE = 60;
const HOUR = 60 * MINUTE;

describe('time-format', () => {
  describe('formatDuration', () => {
    it('shows minutes under an hour', () => {
      expect(formatDuration(0)).toBe('0 min');
      expect(formatDuration(5 * MINUTE + 59.9)).toBe('5 min');
    });

    it('shows seconds under a minute', () => {
      expect(formatDuration(0.4)).toBe('0 sec');
      expect(formatDuration(12.9)).toBe('12 sec');
      expect(formatDuration(59.9)).toBe('59 sec');
      expect(formatDuration(MINUTE)).toBe('1 min');
    });

    it('shows hours and padded minutes from an hour', () => {
      expect(formatDuration(HOUR)).toBe('1 h 00 min');
      expect(formatDuration(25 * HOUR + 5 * MINUTE)).toBe('25 h 05 min');
    });

    it('adds seconds under an hour withSeconds', () => {
      const withSeconds = { withSeconds: true };
      expect(formatDuration(0, withSeconds)).toBe('0 min');
      expect(formatDuration(12.9, withSeconds)).toBe('12 sec');
      expect(formatDuration(16 * MINUTE + 5.9, withSeconds)).toBe(
        '16 min 05 sec',
      );
      expect(formatDuration(HOUR + 5 * MINUTE + 12, withSeconds)).toBe(
        '1 h 05 min',
      );
    });

    it('shortens two units when compact', () => {
      const compact = { compact: true };
      expect(formatDuration(12.9, compact)).toBe('12 sec');
      expect(formatDuration(5 * MINUTE, compact)).toBe('5 min');
      expect(formatDuration(HOUR + 5 * MINUTE, compact)).toBe('1h 05m');
      expect(
        formatDuration(5 * MINUTE + 7, { ...compact, withSeconds: true }),
      ).toBe('5m 07s');
    });
  });

  describe('roundDuration', () => {
    it('rounds down to seconds under a minute and to minutes from a minute', () => {
      expect(roundDuration(0.4)).toBe(0);
      expect(roundDuration(59.9)).toBe(59);
      expect(roundDuration(MINUTE)).toBe(MINUTE);
      expect(roundDuration(10 * MINUTE + 59)).toBe(10 * MINUTE);
    });

    it('keeps seconds under an hour withSeconds', () => {
      const withSeconds = { withSeconds: true };
      expect(roundDuration(10 * MINUTE + 59.9, withSeconds)).toBe(659);
      expect(roundDuration(HOUR + 59, withSeconds)).toBe(HOUR);
    });
  });

  describe('formatTimeAgo', () => {
    it('is "just now" under a minute and for a time in the future', () => {
      expect(formatTimeAgo(59_999)).toBe('just now');
      expect(formatTimeAgo(-5000)).toBe('just now');
    });

    it('counts minutes, hours and days, rounded down', () => {
      expect(formatTimeAgo(25 * MINUTE * 1000)).toBe('25 min ago');
      expect(formatTimeAgo((2 * HOUR - 1) * 1000)).toBe('1 h ago');
      expect(formatTimeAgo(30 * HOUR * 1000)).toBe('yesterday');
      expect(formatTimeAgo(72 * HOUR * 1000)).toBe('3 days ago');
    });
  });
});
