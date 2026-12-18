import { describe, expect, it } from 'vitest';
import { formatTime } from './utils';

describe('formatTime', () => {
  it('formats zero and sub-minute seconds', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(5)).toBe('0:05');
    expect(formatTime(59)).toBe('0:59');
  });

  it('formats minutes and seconds', () => {
    expect(formatTime(60)).toBe('1:00');
    expect(formatTime(83)).toBe('1:23');
    expect(formatTime(3599)).toBe('59:59');
  });

  it('formats hours, minutes, and seconds when >= 1 hour', () => {
    expect(formatTime(3600)).toBe('1:00:00');
    expect(formatTime(3725)).toBe('1:02:05');
  });

  it('clamps negative values to zero', () => {
    expect(formatTime(-10)).toBe('0:00');
  });
});
