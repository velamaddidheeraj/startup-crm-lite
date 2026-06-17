import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

/**
 * SearchBar is a controlled, debounced text input for filtering leads.
 * It emits the debounced value via `onChange` after 300ms of inactivity
 * and shows a clear button when there is any text in the field.
 *
 * @component
 * @param {Object}   props
 * @param {string}   props.value     - The current search query value (controlled)
 * @param {Function} props.onChange  - Callback invoked with the debounced search string
 */
export default function SearchBar({ value, onChange }) {
  // Internal "live" value drives the input visually at every keystroke
  const [inputValue, setInputValue] = useState(value);
  const debounceTimer = useRef(null);

  // Keep internal value in sync if the parent resets value externally (e.g. "Clear filters")
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  /**
   * Handles every keystroke: updates the local display value immediately
   * and schedules the debounced parent callback after 300ms of silence.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleChange = (e) => {
    const raw = e.target.value;
    setInputValue(raw);

    // Clear any pending timer so we only fire once the user pauses
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      onChange(raw);
    }, 300);
  };

  /**
   * Clears both the local display value and the debounced parent value immediately.
   */
  const handleClear = () => {
    clearTimeout(debounceTimer.current);
    setInputValue('');
    onChange('');
  };

  return (
    <div className="relative flex-1">
      {/* Leading magnifying glass icon */}
      <Search
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5 pointer-events-none"
        aria-hidden="true"
      />

      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Search by name, company, or email..."
        aria-label="Search leads by name, company, or email"
        className="
          w-full pl-10 pr-9 py-2.5
          bg-slate-50 dark:bg-slate-800
          border border-slate-200 dark:border-slate-700
          text-slate-900 dark:text-slate-100
          placeholder-slate-400
          rounded-xl text-sm font-medium
          focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent focus:bg-white dark:focus:bg-slate-800
          transition-all duration-200
        "
      />

      {/* Clear (×) button — only visible when there is text */}
      {inputValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search query"
          className="
            absolute right-3 top-1/2 -translate-y-1/2
            text-slate-400 hover:text-slate-600 dark:hover:text-slate-200
            transition-colors duration-150 cursor-pointer
            p-0.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700
          "
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
