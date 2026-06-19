import React, { useMemo } from 'react';

const FILTERS = ['All', 'New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];

/**
 * FilterBar component renders clickable status filter buttons with lead counts.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {string} props.activeFilter - Currently selected filter value
 * @param {Function} props.onFilterChange - Callback when a filter button is clicked
 * @param {Array} props.leads - Full leads array used to calculate per-status counts
 * @returns {React.JSX.Element} The rendered filter bar
 */
export default function FilterBar({ activeFilter, onFilterChange, leads }) {
  const counts = useMemo(() => {
    const tally = { All: leads.length };
    FILTERS.slice(1).forEach((status) => {
      tally[status] = leads.filter((lead) => lead.status === status).length;
    });
    return tally;
  }, [leads]);

  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            aria-pressed={isActive}
            className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-500/20'
                : 'bg-slate-900 light:bg-white text-slate-400 light:text-slate-600 border-slate-800 light:border-slate-200 hover:border-indigo-400/45 hover:text-indigo-400 light:hover:text-indigo-600 transition-colors duration-200'
            }`}
          >
            {filter} ({counts[filter]})
          </button>
        );
      })}
    </div>
  );
}
