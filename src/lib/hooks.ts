/**
 * Custom hooks for the calculator.
 */

import { useRef, useState, useCallback, useEffect } from 'react';

/**
 * Returns a debounced version of the callback.
 * The callback will only be invoked after `delay` ms of inactivity.
 */
export function useDebounce<T extends (...args: unknown[]) => void>(
  callback: T,
  delay: number
): T {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callbackRef = useRef(callback);

  // Keep callback ref up to date
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debouncedFn = useCallback(
    (...args: unknown[]) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay]
  ) as T;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debouncedFn;
}

/**
 * Returns the previous value of a variable.
 * Useful for detecting changes and triggering visual feedback.
 */
export function usePreviousValue<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

/**
 * Returns true briefly (for `duration` ms) whenever `value` changes.
 * Useful for triggering CSS flash animations on value changes.
 */
export function useValueChanged(value: string | number | undefined, duration = 600): boolean {
  const [changed, setChanged] = useState(false);
  const previousValue = usePreviousValue(value);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (previousValue !== undefined && value !== previousValue) {
      setChanged(true);
      const timer = setTimeout(() => setChanged(false), duration);
      return () => clearTimeout(timer);
    }
  }, [value, previousValue, duration]);

  return changed;
}
