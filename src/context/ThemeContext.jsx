import React, { createContext, useContext, useEffect, useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

/**
 * The localStorage key under which the dark-mode preference is persisted.
 *
 * @constant {string}
 */
const STORAGE_KEY = 'startup-crm-theme';

/** @type {React.Context<null | Object>} */
export const ThemeContext = createContext(null);

/**
 * ThemeProvider component manages dark/light mode and applies the 'dark'
 * CSS class to the document root element.
 *
 * The user's preference is persisted to localStorage under the key
 * `'startup-crm-theme'` so it survives page refreshes and browser restarts.
 * On first launch, the default is light mode (`false`).
 *
 * @param {Object}           props          - Component properties
 * @param {React.ReactNode}  props.children - Child components to wrap
 * @returns {React.JSX.Element} The provider element
 */
export function ThemeProvider({ children }) {
  // Replaces useState(false) — reads persisted preference on first mount,
  // writes back to localStorage on every toggle.
  const [islightMode, setIslightMode] = useLocalStorage(STORAGE_KEY, false);

  // Sync the 'light' class on <html> whenever the preference changes.
  useEffect(() => {
    if (islightMode) {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [islightMode]);

  /**
   * Toggles between dark mode and light mode, persisting the new preference
   * to localStorage immediately.
   */
  const toggleTheme = useCallback(() => {
    setIslightMode((prev) => !prev);
  }, [setIslightMode]);

  const value = useMemo(
    () => ({ islightMode, toggleTheme }),
    [islightMode, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Custom hook to access theme state and the toggle function from ThemeContext.
 *
 * @returns {{ islightMode: boolean, toggleTheme: Function }}
 * @throws {Error} If called outside of a ThemeProvider
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider. Wrap your app with <ThemeProvider>.');
  }
  return context;
}
