import React, { useState, useMemo, useCallback } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { LayoutGrid, Table, Plus, X } from 'lucide-react';

import LeadForm from '../components/leads/LeadForm';
import LeadCard from '../components/leads/LeadCard';
import LeadTable from '../components/leads/LeadTable';
import SearchBar from '../components/common/SearchBar';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import { useLeads } from '../context/LeadContext';

/**
 * Leads page component coordinates all prospect accounts CRUD operations.
 * It manages local state for search matching, status filtering, view toggling,
 * and handles modal creation inputs with toast indicators.
 *
 * @component
 * @returns {React.JSX.Element} The rendered Leads page
 */
export default function Leads() {
  const { leads, addLead, updateLead, deleteLead } = useLeads();
  const [viewMode, setViewMode] = useState('table');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const handleEditClick = (lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setSelectedLead(null);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (leadId) => {
    const matchedLead = leads.find(l => l.id === leadId);
    if (!matchedLead) return;

    if (window.confirm(`Are you sure you want to permanently delete lead "${matchedLead.name}"?`)) {
      deleteLead(leadId);
      toast.error(`Prospect "${matchedLead.name}" was removed.`, {
        icon: '🗑️',
        duration: 3500
      });
    }
  };

  const handleFormSubmit = (submitData) => {
    if (selectedLead) {
      updateLead(selectedLead.id, submitData);
      toast.success(`Prospect "${submitData.name}" details updated successfully!`, {
        icon: '✅'
      });
    } else {
      addLead(submitData);
      toast.success(`New prospect "${submitData.name}" logged successfully!`, {
        icon: '🎉'
      });
    }

    setIsModalOpen(false);
    setSelectedLead(null);
  };

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter('All');
  }, []);

  const filteredLeads = useMemo(() => {
    return leads
      .filter(lead => activeFilter === 'All' || lead.status === activeFilter)
      .filter(lead =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [leads, activeFilter, searchQuery]);

  return (
    <>
      <div className="space-y-8 animate-scale-in">

      <Toaster position="top-right" reverseOrder={false} />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white light:text-slate-900 tracking-tight transition-colors duration-200">
            Lead Management Panel
          </h1>
          <p className="text-slate-400 light:text-slate-500 mt-1.5 text-sm transition-colors duration-200">
            Maintain customer directories, assign sales statuses, and track inbound deal sources.
          </p>
        </div>

        <button
          onClick={handleAddClick}
          aria-haspopup="dialog"
          className="inline-flex items-center justify-center gap-2 bg-indigo-650 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/15 hover:-translate-y-0.5 transition-all cursor-pointer text-sm"
        >
          <Plus className="w-5 h-5 shrink-0" />
          Add Lead
        </button>
      </div>

      <div className="bg-slate-900 light:bg-white p-4 rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm space-y-4 transition-colors duration-200">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          <div className="hidden md:flex items-center gap-2 border-l border-slate-800 light:border-slate-100 pl-4 shrink-0 transition-colors duration-200">
            <span className="text-xs font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider mr-1.5 transition-colors duration-200">
              Layout Mode:
            </span>

            <button
              onClick={() => setViewMode('table')}
              aria-label="Switch to table grid layout"
              className={`p-2 rounded-xl transition-colors duration-200 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-slate-800 text-indigo-400 light:bg-slate-100 light:text-primary'
                  : 'text-slate-400 light:text-slate-500 hover:bg-slate-850 light:hover:bg-slate-50'
              }`}
            >
              <Table className="w-5 h-5" />
            </button>

            <button
              onClick={() => setViewMode('cards')}
              aria-label="Switch to profile cards grid layout"
              className={`p-2 rounded-xl transition-colors duration-200 cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-slate-800 text-indigo-400 light:bg-slate-100 light:text-primary'
                  : 'text-slate-400 light:text-slate-500 hover:bg-slate-850 light:hover:bg-slate-50'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
        </div>

        <FilterBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          leads={leads}
        />
      </div>

      <div className="transition-all duration-300">
        {filteredLeads.length > 0 ? (
          <>
            <div className="block md:hidden">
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

            <div className="hidden md:block">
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
          <EmptyState
            hasLeads={leads.length > 0}
            onClearFilters={handleClearFilters}
          />
        )}
      </div>

      </div>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-0 md:p-4"
        >
          <div className="bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 rounded-none md:rounded-3xl w-full h-full md:h-auto max-w-none md:max-w-lg shadow-2xl p-6 relative animate-scale-in transition-colors duration-200 overflow-y-auto">

            <button
              onClick={() => {
                setIsModalOpen(false);
                setSelectedLead(null);
              }}
              aria-label="Close form dialog"
              className="absolute right-4 top-4 p-1.5 text-slate-400 hover:bg-slate-850 light:hover:bg-slate-50 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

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

    </>
  );
}
