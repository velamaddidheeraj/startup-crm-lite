import { useState, useCallback } from 'react';

/**
 * @template T
 * @typedef {[T, (value: T | ((prev: T) => T)) => void]} UseLocalStorageReturn
 * A tuple identical in shape to React's useState return value.
 */

/**
 * Safely reads and writes a value to localStorage, falling back to an
 * in-memory state when the storage API is unavailable (private browsing,
 * storage quota exceeded, or non-browser environments).
 *
 * The returned `[storedValue, setValue]` tuple is API-compatible with
 * React's `useState`, so the hook can be used as a drop-in replacement.
 *
 * @template T
 * @param {string} key          - The localStorage key to read/write.
 * @param {T | (() => T)} initialValue
 *   The value (or lazy initializer function) to use when the key does not
 *   yet exist in localStorage or when the stored JSON cannot be parsed.
 * @returns {UseLocalStorageReturn<T>} A `[value, setter]` pair.
 *
 * @example
 * // Works with any serialisable type
 * const [leads, setLeads] = useLocalStorage('crm-leads', []);
 * const [dark, setDark]   = useLocalStorage('crm-theme', false);
 * const [count, setCount] = useLocalStorage('crm-count', 0);
 */
function useLocalStorage(key, initialValue) {
  /**
   * Lazy initializer for useState.
   * Runs only once on mount; reads from localStorage or falls back to
   * `initialValue`.  All failure modes are caught so the hook never throws.
   *
   * @returns {T}
   */
  const [storedValue, setStoredValue] = useState(() => {
    // Resolve lazy initialValue functions (mirrors useState's own API).
    const resolvedInitial =
      typeof initialValue === 'function' ? initialValue() : initialValue;

    try {
      // Guard: localStorage may be completely absent in some environments.
      if (typeof window === 'undefined' || !window.localStorage) {
        return resolvedInitial;
      }

      const raw = window.localStorage.getItem(key);

      // Key not yet written — return the initial value.
      if (raw === null) {
        return resolvedInitial;
      }

      // Key exists — attempt to deserialise.
      return JSON.parse(raw);
    } catch (error) {
      // JSON.parse failure or SecurityError from localStorage access.
      // Degrade gracefully; the hook still works, just without persistence.
      if (process.env.NODE_ENV !== 'production') {
        console.warn(
          `[useLocalStorage] Failed to read key "${key}" from localStorage. ` +
            `Falling back to initialValue.`,
          error
        );
      }
      return resolvedInitial;
    }
  });

  /**
   * Writes `newValue` to React state **and** persists it to localStorage
   * atomically from the caller's perspective.
   *
   * Accepts either a plain value or an updater function — identical to the
   * setter returned by `useState`.
   *
   * @param {T | ((prev: T) => T)} newValue
   */
  const setValue = useCallback(
    (newValue) => {
      setStoredValue((prev) => {
        // Support functional updater form: setValue(prev => prev + 1)
        const valueToStore =
          typeof newValue === 'function' ? newValue(prev) : newValue;

        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
          }
        } catch (error) {
          // Silently swallow write failures:
          //   - QuotaExceededError  (storage full)
          //   - SecurityError       (private browsing / iframe restrictions)
          // The in-memory state will still be updated so the UI keeps working.
          if (process.env.NODE_ENV !== 'production') {
            console.warn(
              `[useLocalStorage] Failed to write key "${key}" to localStorage.`,
              error
            );
          }
        }

        return valueToStore;
      });
    },
    [key]
  );

  return [storedValue, setValue];
}

export default useLocalStorage;
