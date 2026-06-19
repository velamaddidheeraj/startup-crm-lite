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
 * @param {string} props.leads[].createdAt - ISO string when the lead was created
 * @returns {React.JSX.Element} The rendered recent activity table card
 */
export default function RecentLeads({ leads }) {
  
  // Sort leads by creation date (descending order) and extract the top 5 records
  const recentLeads = React.useMemo(() => {
    if (!leads) return [];
    return [...leads]
      .sort((a, b) => new Date(b.createdAt || b.dateAdded) - new Date(a.createdAt || a.dateAdded))
      .slice(0, 5);
  }, [leads]);

  /**
   * Helper function returning custom Tailwind styling classes for lead status badges
   *
   * @param {string} status - The lead status value
   * @returns {string} Tailwind utility classes for colors and borders
   */
  const getStatusBadgeStyle = (status) => {
    const baseStyle = "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border transition-colors duration-200";
    switch (status) {
      case 'New':
        return `${baseStyle} bg-blue-950/20 text-blue-400 border-blue-900/40 light:bg-blue-50 light:text-blue-700 light:border-blue-200`;
      case 'Contacted':
        return `${baseStyle} bg-amber-950/20 text-warning border-amber-900/40 light:bg-amber-50 light:text-amber-800 light:border-amber-200`;
      case 'Meeting Scheduled':
        return `${baseStyle} bg-indigo-950/20 text-indigo-400 border-indigo-900/40 light:bg-indigo-50 light:text-indigo-700 light:border-indigo-200`;
      case 'Proposal Sent':
        return `${baseStyle} bg-purple-950/20 text-purple-400 border-purple-900/40 light:bg-purple-50 light:text-purple-700 light:border-purple-200`;
      case 'Won':
        return `${baseStyle} bg-emerald-950/20 text-success border-emerald-900/40 light:bg-emerald-50 light:text-emerald-700 light:border-emerald-200`;
      case 'Lost':
        return `${baseStyle} bg-rose-950/20 text-danger border-rose-900/40 light:bg-rose-50 light:text-rose-700 light:border-rose-200`;
      default:
        return `${baseStyle} bg-slate-800 text-slate-400 border-slate-700 light:bg-slate-50 light:text-slate-700 light:border-slate-200`;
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
    <div className="bg-slate-900 light:bg-white p-6 rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm flex flex-col justify-between h-full transition-colors duration-200">
      
      {/* Title Header */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white light:text-slate-900 transition-colors duration-200">
          Recent Lead Additions
        </h3>
        <p className="text-xs text-slate-400 light:text-slate-500 mt-1 transition-colors duration-200">
          A summary tracking the latest 5 prospects added to your sales funnel
        </p>
      </div>

      {/* Leads Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 light:border-slate-100 text-xs font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider transition-colors duration-200">
              <th className="pb-3 pr-4">Lead Name</th>
              <th className="pb-3 pr-4">Company</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3 text-right">Date Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 light:divide-slate-100">
            {recentLeads.length > 0 ? (
              recentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-800/10 light:hover:bg-slate-50/40 transition-colors duration-200">
                  
                  {/* Column 1: Name */}
                  <td className="py-3.5 pr-4 text-sm font-bold text-slate-100 light:text-slate-900 transition-colors duration-200">
                    {lead.name}
                  </td>
                  
                  {/* Column 2: Company */}
                  <td className="py-3.5 pr-4 text-sm text-slate-400 light:text-slate-500 font-medium transition-colors duration-200">
                    {lead.company}
                  </td>
                  
                  {/* Column 3: Status badge */}
                  <td className="py-3.5 pr-4">
                    <span className={getStatusBadgeStyle(lead.status)}>
                      {lead.status}
                    </span>
                  </td>
                  
                  {/* Column 4: Date Added */}
                  <td className="py-3.5 text-sm font-semibold text-slate-450 light:text-slate-550 text-right transition-colors duration-200">
                    {formatDate(lead.createdAt || lead.dateAdded)}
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
