import React from 'react';
import { Pencil, Trash2, Mail, Calendar, Globe } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * LeadTable component displays leads in a traditional spreadsheet-style layout.
 * Best optimized for larger viewport widths (desktops/tablets).
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Array<Object>} props.leads - Array of lead objects
 * @param {string|number} props.leads[].id - Unique identifier of the lead
 * @param {string} props.leads[].name - Contact's full name
 * @param {string} props.leads[].company - Company name
 * @param {string} props.leads[].status - Pipeline stage status
 * @param {string} props.leads[].email - Contact email address
 * @param {string} [props.leads[].phone] - Contact phone number
 * @param {string} [props.leads[].source] - Lead acquisition source (e.g. "LinkedIn")
 * @param {string} [props.leads[].createdAt] - ISO date string when the lead was created
 * @param {Function} props.onEdit - Callback function triggered when editing a lead record
 * @param {Function} props.onDelete - Callback function triggered when deleting a lead record
 * @returns {React.JSX.Element} The rendered lead list table
 */
export default function LeadTable({ leads, onEdit, onDelete }) {
  
  /**
   * Formats the ISO date added string into a readable format (e.g. "Jun 16, 2026")
   *
   * @param {string} dateString - Date string representation
   * @returns {string} Formatted output text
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
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm overflow-hidden transition-colors duration-200">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-850 light:bg-slate-50 border-b border-slate-800 light:border-slate-100 text-xs font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider transition-colors duration-200">
              <th className="px-6 py-4">Lead Name</th>
              <th className="px-6 py-4">Company</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Source</th>
              <th className="px-6 py-4">Date Added</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 light:divide-slate-100 transition-colors duration-200">
            {leads.length > 0 ? (
              leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-800/20 light:hover:bg-slate-50/50 transition-colors duration-200 group">
                  
                  {/* Column 1: Name */}
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-slate-100 light:text-slate-950 group-hover:text-indigo-400 group-hover:light:text-indigo-600 transition-colors duration-200">
                      {lead.name}
                    </span>
                  </td>
                  
                  {/* Column 2: Company */}
                  <td className="px-6 py-4 text-sm text-slate-350 light:text-slate-600 font-medium transition-colors duration-200">
                    {lead.company}
                  </td>
                  
                  {/* Column 3: Status Badge */}
                  <td className="px-6 py-4">
                    <StatusBadge status={lead.status} />
                  </td>
                  
                  {/* Column 4: Email */}
                  <td className="px-6 py-4 text-sm text-slate-400 light:text-slate-600 font-medium transition-colors duration-200">
                    <span className="flex items-center gap-1.5 truncate max-w-[180px]">
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                      {lead.email}
                    </span>
                  </td>
                  
                  {/* Column 5: Source */}
                  <td className="px-6 py-4 text-sm text-slate-400 light:text-slate-600 font-medium transition-colors duration-200">
                    <span className="flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-slate-400 shrink-0" />
                      {lead.source || 'Other'}
                    </span>
                  </td>
                  
                  {/* Column 6: Date Added */}
                  <td className="px-6 py-4 text-sm text-slate-450 light:text-slate-500 font-semibold transition-colors duration-200">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                      {formatDate(lead.createdAt || lead.dateAdded)}
                    </span>
                  </td>
                  
                  {/* Column 7: Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                      
                      {/* Pencil Edit button */}
                      <button
                        onClick={() => onEdit(lead)}
                        title="Edit Lead"
                        className="p-1.5 hover:bg-slate-800 light:hover:bg-slate-100 hover:text-indigo-400 light:hover:text-primary rounded-lg transition-colors duration-200 cursor-pointer text-slate-400"
                      >
                        <Pencil className="w-5 h-5" />
                      </button>
                      
                      {/* Trash Delete button */}
                      <button
                        onClick={() => onDelete(lead.id)}
                        title="Delete Lead"
                        className="p-1.5 hover:bg-rose-950/30 light:hover:bg-rose-50 hover:text-danger rounded-lg transition-colors duration-200 cursor-pointer text-slate-400"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              // Empty search filter placeholder
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-sm font-semibold text-slate-400">
                  No matching lead accounts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
