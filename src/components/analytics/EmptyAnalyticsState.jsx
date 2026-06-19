import React from 'react';
import { BarChart3, PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * Full-page empty state shown on the Analytics page when leads.length === 0.
 */
const EmptyAnalyticsState = React.memo(function EmptyAnalyticsState() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center py-28 gap-6 text-center">
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500/15 to-violet-500/15 border border-indigo-900/40 light:border-indigo-100 flex items-center justify-center transition-colors duration-200">
        <BarChart3 className="w-9 h-9 text-indigo-500" />
      </div>
      <div className="space-y-2 max-w-sm">
        <h2 className="text-xl font-bold text-white light:text-slate-900 transition-colors duration-200">
          No analytics available yet
        </h2>
        <p className="text-sm text-slate-400 light:text-slate-500 leading-relaxed transition-colors duration-200">
          Add your first lead to start tracking business performance, conversion rates,
          and revenue trends.
        </p>
      </div>
      <button
        onClick={() => navigate('/leads')}
        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 transition-all text-sm cursor-pointer"
      >
        <PlusCircle className="w-4 h-4" />
        Add Lead
      </button>
    </div>
  );
});

export default EmptyAnalyticsState;
