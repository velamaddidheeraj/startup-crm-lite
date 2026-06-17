import React from 'react';

/**
 * RecentLeads component displays a clean table listing the 5 most recently created leads.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Array<Object>} props.leads - Master array of lead records
 * @param {string|number} props.leads[].id - Unique identifier of the lead
 * @param {string} props.leads[].name - Full name of the lead contact
 * @param {string} props.leads[].company - Name of the lead's company
 * @param {string} props.leads[].status - Pipeline stage status (e.g. "New", "Won")
 * @param {string} props.leads[].dateAdded - ISO string or Date representation of when the lead was added
 * @returns {React.JSX.Element} The rendered recent activity table card
 */
export default function RecentLeads({ leads }) {
  
  // Sort leads by creation date (descending order) and extract the top 5 records
  const recentLeads = React.useMemo(() => {
    if (!leads) return [];
    return [...leads]
      .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
      .slice(0, 5);
  }, [leads]);

  /**
   * Helper function returning custom Tailwind styling classes for lead status badges
   *
   * @param {string} status - The lead status value
   * @returns {string} Tailwind utility classes for colors and borders
   */
  const getStatusBadgeStyle = (status) => {
    const baseStyle = "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border";
    switch (status) {
      case 'New':
        return `${baseStyle} bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/40`;
      case 'Contacted':
        return `${baseStyle} bg-amber-50 text-warning border-amber-200 dark:bg-amber-950/20 dark:text-warning dark:border-amber-900/40`;
      case 'Qualified':
        return `${baseStyle} bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/40`;
      case 'Proposal':
        return `${baseStyle} bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/40`;
      case 'Won':
        return `${baseStyle} bg-emerald-50 text-success border-emerald-200 dark:bg-emerald-950/20 dark:text-success dark:border-emerald-900/40`;
      case 'Lost':
        return `${baseStyle} bg-rose-50 text-danger border-rose-200 dark:bg-rose-950/20 dark:text-danger dark:border-rose-900/40`;
      default:
        return `${baseStyle} bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700`;
    }
  };

  /**
   * Format date strings into human readable text (e.g. "Jun 16, 2026")
   *
   * @param {string} dateString - Date string representation
   * @returns {string} Formatted output string
   */
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-full">
      
      {/* Title Header */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Recent Lead Additions
        </h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          A summary tracking the latest 5 prospects added to your sales funnel
        </p>
      </div>

      {/* Leads Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">
              <th className="pb-3 pr-4">Lead Name</th>
              <th className="pb-3 pr-4">Company</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3 text-right">Date Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
            {recentLeads.length > 0 ? (
              recentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-800/10 transition-colors">
                  
                  {/* Column 1: Name */}
                  <td className="py-3.5 pr-4 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lead.name}
                  </td>
                  
                  {/* Column 2: Company */}
                  <td className="py-3.5 pr-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                    {lead.company}
                  </td>
                  
                  {/* Column 3: Status badge */}
                  <td className="py-3.5 pr-4">
                    <span className={getStatusBadgeStyle(lead.status)}>
                      {lead.status}
                    </span>
                  </td>
                  
                  {/* Column 4: Date Added */}
                  <td className="py-3.5 text-sm font-semibold text-slate-450 dark:text-slate-500 text-right">
                    {formatDate(lead.dateAdded)}
                  </td>
                  
                </tr>
              ))
            ) : (
              // Empty list state fallback
              <tr>
                <td colSpan="4" className="py-8 text-center text-sm font-semibold text-slate-400">
                  No prospects recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
