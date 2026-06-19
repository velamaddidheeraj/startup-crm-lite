import React from 'react';
import { Calendar } from 'lucide-react';

const RANGES = [
  { key: '7d',  label: 'Last 7 Days' },
  { key: '30d', label: 'Last 30 Days' },
  { key: '90d', label: 'Last 90 Days' },
  { key: '1y',  label: 'This Year' },
  { key: 'all', label: 'All Time' },
];

/**
 * Date-range filter pill strip for the Analytics page header.
 *
 * @param {{ range: string, setRange: (key: string) => void }} props
 */
const AnalyticsFilters = React.memo(function AnalyticsFilters({ range, setRange }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400 light:text-slate-500 mr-1 transition-colors duration-200">
        <Calendar className="w-3.5 h-3.5" />
        Range
      </span>
      {RANGES.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setRange(key)}
          className={`
            px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer
            ${range === key
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
              : 'bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 text-slate-400 light:text-slate-600 hover:border-indigo-400 hover:text-indigo-400 light:hover:text-indigo-600 transition-colors duration-200'
            }
          `}
        >
          {label}
        </button>
      ))}
    </div>
  );
});

export default AnalyticsFilters;
