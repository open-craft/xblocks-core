import { act, renderHook } from '@opencraft/xblock-react-utils/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useStopwatch } from './useStopwatch';

describe('useStopwatch', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('ticks only while running, freezes when stopped, and resets', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ running }) => useStopwatch(running),
      { initialProps: { running: true } },
    );

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(result.current.seconds).toBe(3);
    expect(result.current.getSeconds()).toBe(3);

    rerender({ running: false });
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.seconds).toBe(3);

    act(() => {
      result.current.reset();
    });
    expect(result.current.seconds).toBe(0);
    expect(result.current.getSeconds()).toBe(0);
  });
});
