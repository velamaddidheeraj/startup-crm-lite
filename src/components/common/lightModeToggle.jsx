import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function LightModeToggle() {
  const { islightMode, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-bold text-slate-400 light:text-slate-500 transition-colors duration-200 select-none">
        {islightMode ? 'Light Mode' : 'Dark Mode'}
      </span>
      <button
        type="button"
        onClick={toggleTheme}
        className="relative flex items-center justify-between w-14 h-7.5 rounded-full bg-slate-900 light:bg-slate-200 p-1 cursor-pointer transition-colors duration-200 focus:outline-none"
        aria-label="Toggle light mode"
      >
        <Sun className={`w-3.5 h-3.5 z-10 transition-colors duration-200 ${!islightMode ? 'text-amber-400' : 'text-slate-400'}`} />
        <Moon className={`w-3.5 h-3.5 z-10 transition-colors duration-200 ${islightMode ? 'text-indigo-600' : 'text-slate-500'}`} />
        <div
          className={`absolute top-0.75 left-0.75 w-6 h-6 rounded-full bg-slate-800 light:bg-white shadow-md transform transition-transform duration-200 ${
            islightMode ? 'translate-x-6.5' : ''
          }`}
        />
      </button>
    </div>
  );
}
