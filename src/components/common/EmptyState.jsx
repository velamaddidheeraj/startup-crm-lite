import React from 'react';
import { Search, Inbox } from 'lucide-react';

/**
 * EmptyState component displays a friendly message when no leads are visible.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {boolean} props.hasLeads - Whether the total leads array has any records
 * @param {Function} [props.onClearFilters] - Callback to reset search and filter state
 * @returns {React.JSX.Element} The rendered empty state
 */
export default function EmptyState({ hasLeads, onClearFilters }) {
  const isFiltered = hasLeads;

  return (
    <div className="bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 rounded-3xl p-16 text-center shadow-sm transition-colors duration-200">
      <div className="max-w-sm mx-auto space-y-4">
        <div className="w-16 h-16 bg-slate-850 light:bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400 transition-colors duration-200">
          {isFiltered ? (
            <Search className="w-7 h-7" />
          ) : (
            <Inbox className="w-7 h-7" />
          )}
        </div>

        {isFiltered ? (
          <>
            <h3 className="text-lg font-bold text-white light:text-slate-900 transition-colors duration-200">
              No leads found
            </h3>
            <p className="text-sm text-slate-400 light:text-slate-500 leading-relaxed transition-colors duration-200">
              No leads match your current search or filter. Try adjusting your criteria or clear all filters to see every lead.
            </p>
            {onClearFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex items-center justify-center gap-1.5 text-sm font-bold text-indigo-400 light:text-indigo-600 hover:text-indigo-300 light:hover:text-indigo-700 transition-colors duration-200 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </>
        ) : (
          <>
            <h3 className="text-lg font-bold text-white light:text-slate-900 transition-colors duration-200">
              No leads yet
            </h3>
            <p className="text-sm text-slate-400 light:text-slate-500 leading-relaxed transition-colors duration-200">
              Your pipeline is empty. Click &ldquo;Add Lead&rdquo; to register your first prospect.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
