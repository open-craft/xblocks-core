import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Whole-second stopwatch that ticks only while `running` is true.
 * `getSeconds` is stable and always returns the latest value, so callbacks
 * can read the time without re-binding on every tick.
 */
export function useStopwatch(running: boolean) {
  const [seconds, setSeconds] = useState(0);
  const secondsRef = useRef(0);

  useEffect(() => {
    secondsRef.current = seconds;
  }, [seconds]);

  useEffect(() => {
    if (!running) return;
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [running]);

  const reset = useCallback(() => {
    secondsRef.current = 0;
    setSeconds(0);
  }, []);

  const getSeconds = useCallback(() => secondsRef.current, []);

  return { seconds, reset, getSeconds };
}
