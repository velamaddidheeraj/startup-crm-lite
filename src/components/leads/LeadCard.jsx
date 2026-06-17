import React from 'react';
import { Pencil, Trash2, Mail, Phone, DollarSign, Globe, Briefcase } from 'lucide-react';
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
 * @param {number} [props.lead.value] - Estimated financial value of the prospect deal
 * @param {string} [props.lead.source] - Lead acquisition source (e.g. "LinkedIn")
 * @param {Function} props.onEdit - Callback function triggered when the pencil button is clicked
 * @param {Function} props.onDelete - Callback function triggered when the delete button is clicked
 * @returns {React.JSX.Element} The rendered lead card component
 */
export default function LeadCard({ lead, onEdit, onDelete }) {
  
  // Format deal values as currencies for readability
  const formattedValue = lead.value !== undefined 
    ? lead.value.toLocaleString()
    : '0';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md flex flex-col justify-between h-full group relative">
      
      {/* Top section: Header contact info & Status Badge */}
      <div className="space-y-4">
        
        {/* Name, Company and top action shortcuts */}
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1.5 max-w-[70%]">
            <h4 className="text-base font-extrabold text-slate-950 dark:text-white truncate" title={lead.name}>
              {lead.name}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5 truncate">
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
              className="p-1.5 hover:bg-slate-50 hover:text-primary dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-slate-400"
            >
              <Pencil className="w-4 h-4" />
            </button>
            
            {/* Delete trash button */}
            <button
              onClick={() => onDelete(lead.id)}
              aria-label={`Delete ${lead.name}`}
              className="p-1.5 hover:bg-rose-50 hover:text-danger dark:hover:bg-rose-950/30 rounded-lg transition-colors cursor-pointer text-slate-400"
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
      <div className="border-t border-b border-slate-100 dark:border-slate-800/80 my-5 py-4 space-y-2.5">
        
        {/* Row: Email */}
        <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400 font-medium truncate">
          <Mail className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="truncate">{lead.email}</span>
        </div>

        {/* Row: Phone */}
        <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
          <Phone className="w-4 h-4 text-slate-400 shrink-0" />
          <span>{lead.phone || 'No phone recorded'}</span>
        </div>

        {/* Row: Source */}
        {lead.source && (
          <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
            <Globe className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Source: <b className="font-semibold text-slate-800 dark:text-slate-300">{lead.source}</b></span>
          </div>
        )}

      </div>

      {/* Bottom section: Estimated deal value metrics */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Est. Deal Value
        </span>
        <span className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-0.5">
          <DollarSign className="w-4 h-4 text-emerald-500 shrink-0" />
          {formattedValue}
        </span>
      </div>

    </div>
  );
}
