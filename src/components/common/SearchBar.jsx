import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

/**
 * SearchBar component renders a debounced search input with icon and clear button.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {string} props.value - Controlled search value from parent
 * @param {Function} props.onChange - Callback fired 300ms after user stops typing
 * @returns {React.JSX.Element} The rendered search bar
 */
export default function SearchBar({ value, onChange }) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localValue, onChange, value]);

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className="relative flex-1">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
      <input
        type="text"
        placeholder="Search by name, company, or email..."
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        aria-label="Search leads by name, company, or email"
        className="w-full pl-11 pr-10 py-2.5 bg-slate-800 light:bg-slate-50 border border-slate-700 light:border-slate-200 text-slate-100 light:text-slate-950 placeholder-slate-400 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-slate-855 light:focus:bg-white transition-all duration-200"
      />
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 light:text-slate-450 hover:text-slate-200 light:hover:text-slate-600 transition-colors duration-200 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
