import { useCallback, useEffect, useRef, useState } from 'react';

const ANNOUNCE_DEBOUNCE_MS = 300;

/** Debounced ARIA live-region announcer with automatic unmount cleanup. */
export function useAnnouncer() {
  const [liveMessage, setLiveMessage] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const clear = useCallback(() => {
    clearTimeout(timerRef.current);
    setLiveMessage('');
  }, []);

  const announce = useCallback((message: string) => {
    // Clear first so repeated messages are re-announced by screen readers.
    setLiveMessage('');
    // Avoid cascading on quick user actions.
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setLiveMessage(message);
    }, ANNOUNCE_DEBOUNCE_MS);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return { liveMessage, announce, clear };
}
