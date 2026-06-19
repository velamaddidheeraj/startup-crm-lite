import React from 'react';
import { Plus, List, Download, Sparkles } from 'lucide-react';

/**
 * QuickActions component displays a list of standard dashboard control buttons.
 * It provides buttons to add a new lead, navigate to all leads, or trigger file exports.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Function} props.onAddLeadClick - Callback function triggered when "Add New Lead" is clicked
 * @param {Function} props.onViewAllClick - Callback function triggered when "View All Leads" is clicked
 * @param {Function} props.onExportClick - Callback function triggered when "Export Data" is clicked
 * @returns {React.JSX.Element} The rendered quick actions box widget
 */
export default function QuickActions({ onAddLeadClick, onViewAllClick, onExportClick }) {
  return (
    <div className="bg-slate-900 light:bg-white p-6 rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm flex flex-col justify-between h-full transition-colors duration-200">
      
      {/* Widget Header */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-white light:text-slate-900 transition-colors duration-200">
          CRM Pipeline Tools
        </h3>
        <p className="text-xs text-slate-400 light:text-slate-500 mt-1 transition-colors duration-200">
          Perform immediate modifications and analytical operations on your client list
        </p>
      </div>

      {/* Action Buttons Panel */}
      <div className="flex flex-col gap-4">
        
        {/* Action 1: Add New Lead */}
        <button
          onClick={onAddLeadClick}
          className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4.5 py-3 rounded-xl shadow-lg shadow-indigo-500/10 hover:-translate-y-0.5 transition-all cursor-pointer text-sm"
        >
          <Plus className="w-5 h-5 shrink-0" />
          Add New Lead
        </button>

        {/* Action 2: View All Leads */}
        <button
          onClick={onViewAllClick}
          className="w-full inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 light:bg-white light:hover:bg-slate-50 border border-slate-700 light:border-slate-200 text-slate-200 light:text-slate-700 font-semibold px-4.5 py-3 rounded-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer text-sm"
        >
          <List className="w-5 h-5 text-slate-400 shrink-0" />
          View All Leads
        </button>

        {/* Action 3: Export Data */}
        <button
          onClick={onExportClick}
          className="w-full inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-750 light:bg-white light:hover:bg-slate-50 border border-slate-700 light:border-slate-200 text-slate-200 light:text-slate-700 font-semibold px-4.5 py-3 rounded-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer text-sm"
        >
          <Download className="w-5 h-5 text-slate-400 shrink-0" />
          Export Leads CSV
        </button>

      </div>

      {/* Decorative footer info */}
      <div className="mt-6 pt-4 border-t border-slate-800 light:border-slate-100 flex items-center gap-2 text-[10px] text-slate-400 transition-colors duration-200">
        <Sparkles className="w-3.5 h-3.5 text-warning" />
        <span>Action shortcuts synced with pipeline logs.</span>
      </div>

    </div>
  );
}
