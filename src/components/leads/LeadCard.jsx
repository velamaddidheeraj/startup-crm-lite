import React from 'react';
import { Pencil, Trash2, Mail, Phone, Calendar, Globe, Briefcase } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * LeadCard component renders a single lead's profile information (Name, Company,
 * Status, Email, Phone, and estimated value) inside a clean, responsive card container.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Object} props.lead - The lead object to display
 * @param {string|number} props.lead.id - Unique ID of the lead record
 * @param {string} props.lead.name - Full name of the contact
 * @param {string} props.lead.company - Company name of the lead
 * @param {string} props.lead.status - Status stage of the lead
 * @param {string} props.lead.email - Contact email address
 * @param {string} [props.lead.phone] - Contact phone number
 * @param {string} [props.lead.source] - Lead acquisition source (e.g. "LinkedIn")
 * @param {string} [props.lead.createdAt] - ISO date string when the lead was created
 * @param {Function} props.onEdit - Callback function triggered when the pencil button is clicked
 * @param {Function} props.onDelete - Callback function triggered when the delete button is clicked
 * @returns {React.JSX.Element} The rendered lead card component
 */
export default function LeadCard({ lead, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 p-6 rounded-2xl shadow-sm transition-colors duration-200 transform hover:-translate-y-1 hover:shadow-md flex flex-col justify-between h-full group relative">
      
      {/* Top section: Header contact info & Status Badge */}
      <div className="space-y-4">
        
        {/* Name, Company and top action shortcuts */}
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1.5 max-w-[70%]">
            <h4 className="text-base font-extrabold text-white light:text-slate-950 truncate transition-colors duration-200" title={lead.name}>
              {lead.name}
            </h4>
            <p className="text-xs text-slate-400 light:text-slate-500 font-semibold flex items-center gap-1.5 truncate transition-colors duration-200">
              <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {lead.company}
            </p>
          </div>

          {/* Action buttons (pencil, trash) displayed in the top right */}
          <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
            
            {/* Edit pencil button */}
            <button
              onClick={() => onEdit(lead)}
              aria-label={`Edit ${lead.name}`}
              className="p-1.5 hover:bg-slate-800 light:hover:bg-slate-50 hover:text-indigo-400 light:hover:text-primary rounded-lg transition-colors duration-200 cursor-pointer text-slate-400"
            >
              <Pencil className="w-4 h-4" />
            </button>
            
            {/* Delete trash button */}
            <button
              onClick={() => onDelete(lead.id)}
              aria-label={`Delete ${lead.name}`}
              className="p-1.5 hover:bg-rose-950/30 light:hover:bg-rose-50 hover:text-danger rounded-lg transition-colors duration-200 cursor-pointer text-slate-400"
            >
              <Trash2 className="w-4 h-4" />
            </button>

          </div>
        </div>

        {/* Lead status representation */}
        <div>
          <StatusBadge status={lead.status} />
        </div>

      </div>

      {/* Middle section: Detailed contact rows */}
      <div className="border-t border-b border-slate-800 light:border-slate-100 my-5 py-4 space-y-2.5 transition-colors duration-200">
        
        {/* Row: Email */}
        <div className="flex items-center gap-2.5 text-xs text-slate-400 light:text-slate-600 font-medium truncate transition-colors duration-200">
          <Mail className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="truncate">{lead.email}</span>
        </div>

        {/* Row: Phone */}
        <div className="flex items-center gap-2.5 text-xs text-slate-400 light:text-slate-600 font-medium transition-colors duration-200">
          <Phone className="w-4 h-4 text-slate-400 shrink-0" />
          <span>{lead.phone || 'No phone recorded'}</span>
        </div>

        {/* Row: Source */}
        {lead.source && (
          <div className="flex items-center gap-2.5 text-xs text-slate-400 light:text-slate-600 font-medium transition-colors duration-200">
            <Globe className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Source: <b className="font-semibold text-slate-300 light:text-slate-800 transition-colors duration-200">{lead.source}</b></span>
          </div>
        )}

      </div>

      {/* Bottom section: Created date */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider transition-colors duration-200">
          Date Added
        </span>
        <span className="text-sm font-extrabold text-white light:text-slate-900 flex items-center gap-1 transition-colors duration-200">
          <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
          {formatDate(lead.createdAt || lead.dateAdded)}
        </span>
      </div>

    </div>
  );
}
