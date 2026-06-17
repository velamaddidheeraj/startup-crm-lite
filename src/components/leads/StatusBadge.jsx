import React from 'react';

/**
 * StatusBadge component displays a colored pill badge based on a lead's stage status.
 * It maps each lead stage to specific visual color classes.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {string} props.status - The status value (e.g. "New", "Contacted", "Meeting Scheduled", "Proposal Sent", "Won", "Lost")
 * @returns {React.JSX.Element} The rendered pill badge
 */
export default function StatusBadge({ status }) {
  // Define mapping for statuses to theme utility style classes
  const styles = {
    'New': 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    'Contacted': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/40',
    'Meeting Scheduled': 'bg-amber-50 text-warning border-amber-200 dark:bg-amber-950/20 dark:text-warning dark:border-amber-900/40',
    'Proposal Sent': 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/40',
    'Won': 'bg-emerald-50 text-success border-emerald-200 dark:bg-emerald-950/20 dark:text-success dark:border-emerald-900/40',
    'Lost': 'bg-rose-50 text-danger border-rose-200 dark:bg-rose-950/20 dark:text-danger dark:border-rose-900/40',
  };

  // Extract the styling string, falling back to gray badge layout if status is unrecognized
  const activeStyle = styles[status] || 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${activeStyle}`}>
      {status}
    </span>
  );
}
