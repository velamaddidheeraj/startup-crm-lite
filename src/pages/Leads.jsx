import React, { useState, useMemo } from 'react';
// Import toast component to trigger green/red alerts
import toast, { Toaster } from 'react-hot-toast';
// Import lucide-react icons for header, view toggles, and searches
import { LayoutGrid, Table, Plus, Search, HelpCircle, X, ArrowUpDown } from 'lucide-react';

// Import our leads dashboard components
import StatusBadge from '../components/leads/StatusBadge';
import LeadForm from '../components/leads/LeadForm';
import LeadCard from '../components/leads/LeadCard';
import LeadTable from '../components/leads/LeadTable';

// Mock list of initial lead database records
const initialLeads = [
  { id: 1, name: 'Alice Cooper', company: 'DevOps Solutions', email: 'alice@devops.io', phone: '+1 (555) 019-2834', status: 'Qualified', source: 'LinkedIn', dateAdded: '2026-06-15T10:00:00Z', value: 8500 },
  { id: 2, name: 'Bob Vance', company: 'Vance Refrigeration', email: 'bob@vanceref.com', phone: '+1 (555) 012-9843', status: 'Contacted', source: 'Referral', dateAdded: '2026-06-14T15:30:00Z', value: 4200 },
  { id: 3, name: 'Charlie Green', company: 'EcoTech Innovations', email: 'charlie@ecotech.net', phone: '+1 (555) 014-3829', status: 'New', source: 'Website', dateAdded: '2026-06-16T08:15:00Z', value: 12000 },
  { id: 4, name: 'Diana Prince', company: 'Amazonia LLC', email: 'diana@amazonia.org', phone: '+1 (555) 018-4720', status: 'Proposal Sent', source: 'Cold Call', dateAdded: '2026-06-12T11:45:00Z', value: 25000 },
  { id: 5, name: 'Evan Wright', company: 'Wright Designs', email: 'evan@wrightdesign.co', phone: '+1 (555) 011-7392', status: 'Won', source: 'Referral', dateAdded: '2026-06-16T10:30:00Z', value: 9800 },
  { id: 6, name: 'Fiona Gallagher', company: 'Gallagher Corp', email: 'fiona@southside.com', phone: '+1 (555) 013-8472', status: 'Lost', source: 'Email Campaign', dateAdded: '2026-06-10T14:20:00Z', value: 3500 }
];

/**
 * Leads page component coordinates all prospect accounts CRUD operations.
 * It manages local state for search matching, view toggling (Cards vs Table grids),
 * and handles modal creation inputs with toast indicators.
 *
 * @component
 * @returns {React.JSX.Element} The rendered Leads page
 */
export default function Leads() {
  // State hook managing master leads array database
  const [leads, setLeads] = useState(initialLeads);
  
  // State hook managing layout display choice ('table' | 'cards') on desktop viewports
  const [viewMode, setViewMode] = useState('table');
  
  // State hook managing lead addition/modification dialog modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State hook storing the current lead selected for modifications (null indicates Create mode)
  const [selectedLead, setSelectedLead] = useState(null);
  
  // State hook for query input search filter strings
  const [searchTerm, setSearchTerm] = useState('');

  /**
   * Triggers edit mode for a specific lead record, loading it to form states and opening the modal
   *
   * @param {Object} lead - The lead object to edit
   */
  const handleEditClick = (lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  /**
   * Opens modal in Create Mode by clearing the selected lead pointer
   */
  const handleAddClick = () => {
    setSelectedLead(null);
    setIsModalOpen(true);
  };

  /**
   * Removes a lead record matching leadId from the state database and displays a red danger toast notification
   *
   * @param {number|string} leadId - Unique ID identifier of the lead to delete
   */
  const handleDeleteClick = (leadId) => {
    const matchedLead = leads.find(l => l.id === leadId);
    if (!matchedLead) return;

    if (window.confirm(`Are you sure you want to permanently delete lead "${matchedLead.name}"?`)) {
      setLeads((prev) => prev.filter((lead) => lead.id !== leadId));
      // Red toast alert triggered on deletions
      toast.error(`Prospect "${matchedLead.name}" was removed.`, {
        icon: '🗑️',
        duration: 3500
      });
    }
  };

  /**
   * Core form submission hub: matches and updates existing fields or creates new prospect records
   *
   * @param {Object} submitData - The lead data returned by LeadForm validations
   */
  const handleFormSubmit = (submitData) => {
    if (selectedLead) {
      // 1. Update Existing Lead record
      setLeads((prev) =>
        prev.map((lead) => (lead.id === selectedLead.id ? submitData : lead))
      );
      toast.success(`Prospect "${submitData.name}" details updated successfully!`, {
        icon: '✅'
      });
    } else {
      // 2. Create New Lead record
      const addedLead = {
        ...submitData,
        id: Date.now(),
        dateAdded: new Date().toISOString()
      };
      setLeads((prev) => [addedLead, ...prev]);
      toast.success(`New prospect "${submitData.name}" logged successfully!`, {
        icon: '🎉'
      });
    }
    
    // Close modal drawer
    setIsModalOpen(false);
    setSelectedLead(null);
  };

  // Filter leads dynamically based on search queries mapping Name, Company, or Email values
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchQuery = searchTerm.toLowerCase();
      return (
        lead.name.toLowerCase().includes(matchQuery) ||
        lead.company.toLowerCase().includes(matchQuery) ||
        lead.email.toLowerCase().includes(matchQuery)
      );
    });
  }, [leads, searchTerm]);

  return (
    <div className="space-y-8 animate-scale-in">
      
      {/* Toast Alert overlay provider */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Page header and descriptors */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-905 dark:text-white tracking-tight">
            Lead Management Panel
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">
            Maintain customer directories, assign sales statuses, and track inbound deal sources.
          </p>
        </div>
        
        {/* Create new prospect button */}
        <button
          onClick={handleAddClick}
          aria-haspopup="dialog"
          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/15 hover:-translate-y-0.5 transition-all cursor-pointer text-sm"
        >
          <Plus className="w-5 h-5 shrink-0" />
          Add Lead
        </button>
      </div>

      {/* Controls: Search queries filter and layout toggles */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center gap-4">
        
        {/* Input: Search text input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search leads by contact name, company, or email address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search leads by contact, company, or email"
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-slate-100 placeholder-slate-400 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-800 transition-all"
          />
        </div>

        {/* View Mode Layout toggles (hidden on mobile - tablet/desktop only) */}
        <div className="hidden lg:flex items-center gap-2 border-l border-slate-100 dark:border-slate-850 pl-4 shrink-0">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1.5">
            Layout Mode:
          </span>
          
          {/* Toggle Button: Table View */}
          <button
            onClick={() => setViewMode('table')}
            aria-label="Switch to table grid layout"
            className={`p-2 rounded-xl transition-all cursor-pointer ${
              viewMode === 'table'
                ? 'bg-slate-100 text-primary dark:bg-slate-800 dark:text-blue-400'
                : 'text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <Table className="w-5 h-5" />
          </button>

          {/* Toggle Button: Cards View */}
          <button
            onClick={() => setViewMode('cards')}
            aria-label="Switch to profile cards grid layout"
            className={`p-2 rounded-xl transition-all cursor-pointer ${
              viewMode === 'cards'
                ? 'bg-slate-100 text-primary dark:bg-slate-800 dark:text-blue-400'
                : 'text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <LayoutGrid className="w-5 h-5" />
          </button>

        </div>
      </div>

      {/* Main Leads display workspace */}
      <div>
        {filteredLeads.length > 0 ? (
          <>
            {/* 1. Mobile layout: Always display cards stack */}
            <div className="block lg:hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredLeads.map((lead) => (
                  <LeadCard
                    key={lead.id}
                    lead={lead}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                  />
                ))}
              </div>
            </div>

            {/* 2. Desktop layout: Switch dynamically based on viewMode toggler */}
            <div className="hidden lg:block">
              {viewMode === 'table' ? (
                <LeadTable
                  leads={filteredLeads}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredLeads.map((lead) => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      onEdit={handleEditClick}
                      onDelete={handleDeleteClick}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          // Empty state view fallback
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-16 text-center shadow-sm">
            <div className="max-w-sm mx-auto space-y-4">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-850 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                No Leads Match Search Query
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Check character spelling or click "Add Lead" to register a new prospect in the CRM system.
              </p>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-primary hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors cursor-pointer"
                >
                  Clear search query
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CRUD Form Dialog Overlay Modal Drawer */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          {/* Modal box */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl p-6 relative animate-scale-in">
            
            {/* Corner escape button */}
            <button
              onClick={() => {
                setIsModalOpen(false);
                setSelectedLead(null);
              }}
              aria-label="Close form dialog"
              className="absolute right-4 top-4 p-1.5 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Mount Lead Form inside */}
            <LeadForm
              initialData={selectedLead}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setIsModalOpen(false);
                setSelectedLead(null);
              }}
            />

          </div>
        </div>
      )}

    </div>
  );
}
