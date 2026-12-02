import { act, renderHook } from '@testing-library/react';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  // Fake timers let the test move time forward instantly instead of really waiting.
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('only updates after the value stops changing', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      {
        initialProps: { value: 'j' },
      },
    );

    rerender({ value: 'jq' });
    act(() => vi.advanceTimersByTime(200));
    rerender({ value: 'jquery' });

    // 200 ms after "jquery": still the first value, the timer was restarted.
    act(() => vi.advanceTimersByTime(200));
    expect(result.current).toBe('j');

    // 300 ms after the last change: now it updates.
    act(() => vi.advanceTimersByTime(100));
    expect(result.current).toBe('jquery');
  });
});
