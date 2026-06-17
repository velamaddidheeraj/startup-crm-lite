import React from 'react';

/**
 * PipelineOverview component renders a visual horizontal progress bar split into 
 * colored segments representing the proportions of leads in each pipeline stage.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Array<Object>} props.leads - Array of lead objects containing a status field
 * @param {string} props.leads[].status - Status of the lead (e.g. "New", "Contacted", "Qualified", "Proposal", "Won", "Lost")
 * @returns {React.JSX.Element} The rendered pipeline overview card
 */
export default function PipelineOverview({ leads }) {
  // Guard clause to handle empty lead data arrays
  const totalLeads = leads ? leads.length : 0;

  // Set up pipeline stages definition with color styles and label text
  const stages = [
    { key: 'New', label: 'New', bgClass: 'bg-blue-500', textClass: 'text-blue-500' },
    { key: 'Contacted', label: 'Contacted', bgClass: 'bg-warning', textClass: 'text-warning' },
    { key: 'Qualified', label: 'Qualified', bgClass: 'bg-indigo-500', textClass: 'text-indigo-500' },
    { key: 'Proposal', label: 'Proposal', bgClass: 'bg-purple-500', textClass: 'text-purple-500' },
    { key: 'Won', label: 'Won', bgClass: 'bg-success', textClass: 'text-success' },
    { key: 'Lost', label: 'Lost', bgClass: 'bg-danger', textClass: 'text-danger' },
  ];

  // Calculate counts for each stage
  const stageStats = stages.map(stage => {
    const count = leads ? leads.filter(lead => lead.status === stage.key).length : 0;
    const percentage = totalLeads > 0 ? (count / totalLeads) * 100 : 0;
    return {
      ...stage,
      count,
      percentage
    };
  });

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-full">
      
      {/* Title section */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Pipeline Conversion Overview
        </h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Distribution of your current {totalLeads} prospects across sales stages
        </p>
      </div>

      {/* Segmented Horizontal Progress Bar wrapper */}
      <div className="my-6">
        <div className="w-full h-4.5 bg-slate-100 dark:bg-slate-800 rounded-full flex overflow-hidden shadow-inner">
          {totalLeads > 0 ? (
            stageStats.map(stage => (
              stage.count > 0 && (
                <div
                  key={stage.key}
                  style={{ width: `${stage.percentage}%` }}
                  className={`${stage.bgClass} h-full transition-all duration-500 hover:opacity-90 relative group cursor-pointer`}
                  title={`${stage.label}: ${stage.count} leads (${Math.round(stage.percentage)}%)`}
                />
              )
            ))
          ) : (
            // Fallback grey filler if leads array is empty
            <div className="w-full h-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
          )}
        </div>
      </div>

      {/* Grid listing the individual stats for each stage with colored dots */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-100 dark:border-slate-800/80 pt-5">
        {stageStats.map(stage => (
          <div key={stage.key} className="flex flex-col">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className={`w-2.5 h-2.5 rounded-full ${stage.bgClass} shrink-0`}></span>
              <span>{stage.label}</span>
            </div>
            <div className="flex items-baseline gap-1 mt-1.5">
              <span className="text-base font-bold text-slate-900 dark:text-white leading-none">
                {stage.count}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                ({Math.round(stage.percentage)}%)
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
