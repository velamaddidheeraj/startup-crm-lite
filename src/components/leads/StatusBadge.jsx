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
    'New': 'bg-slate-800 text-slate-400 border-slate-700 light:bg-slate-100 light:text-slate-700 light:border-slate-200 transition-colors duration-200',
    'Contacted': 'bg-blue-950/20 text-blue-400 border-blue-900/40 light:bg-blue-50 light:text-blue-700 light:border-blue-200 transition-colors duration-200',
    'Meeting Scheduled': 'bg-amber-950/20 text-warning border-amber-900/40 light:bg-amber-50 light:text-amber-800 light:border-amber-200 transition-colors duration-200',
    'Proposal Sent': 'bg-purple-950/20 text-purple-400 border-purple-900/40 light:bg-purple-50 light:text-purple-700 light:border-purple-200 transition-colors duration-200',
    'Won': 'bg-emerald-950/20 text-success border-emerald-900/40 light:bg-emerald-50 light:text-emerald-700 light:border-emerald-200 transition-colors duration-200',
    'Lost': 'bg-rose-950/20 text-danger border-rose-900/40 light:bg-rose-50 light:text-rose-700 light:border-rose-200 transition-colors duration-200',
  };

  // Extract the styling string, falling back to gray badge layout if status is unrecognized
  const activeStyle = styles[status] || styles['New'];

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${activeStyle}`}>
      {status}
    </span>
  );
}
