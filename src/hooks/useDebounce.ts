import { useEffect, useState } from 'react';

// Returns `value`, but only after it has stopped changing for `delayMs`.
// Used for search: the input updates on every key press, but filtering
// waits until the user pauses typing. With a real API, this avoids
// sending one request per key press.
export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Start a timer for the latest value...
    const timer = setTimeout(() => setDebouncedValue(value), delayMs);

    // ...and cancel it if the value changes again before the timer fires.
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debouncedValue;
}
