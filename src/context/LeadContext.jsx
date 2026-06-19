import React, { createContext, useContext, useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { sampleLeads } from '../data/sampleLeads';

const STORAGE_KEY = 'startup-crm-leads';

const STATUS_MIGRATION = {
  Qualified: 'Meeting Scheduled',
  Proposal: 'Proposal Sent',
};

function normalizeLead(raw) {
  const status = STATUS_MIGRATION[raw.status] || raw.status || 'New';
  return {
    id: String(raw.id),
    name: raw.name || '',
    company: raw.company || '',
    email: raw.email || '',
    phone: raw.phone || '',
    status,
    source: raw.source || 'Website',
    createdAt: raw.createdAt || raw.dateAdded || new Date().toISOString(),
  };
}

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return String(Date.now());
}

export const LeadContext = createContext(null);

export function LeadProvider({ children }) {
  const [leads, setLeads] = useLocalStorage(STORAGE_KEY, sampleLeads);

  const normalizedLeads = useMemo(
    () => (Array.isArray(leads) ? leads.map(normalizeLead) : sampleLeads),
    []
  );

  React.useEffect(() => {
    if (Array.isArray(leads) && leads.length > 0) {
      const firstRaw = JSON.stringify(leads[0]);
      const firstNorm = JSON.stringify(normalizeLead(leads[0]));
      if (firstRaw !== firstNorm) {
        setLeads(leads.map(normalizeLead));
      }
    }
  }, []);

  const addLead = useCallback((leadData) => {
    const newLead = {
      ...leadData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...(Array.isArray(prev) ? prev : [])]);
    return newLead;
  }, [setLeads]);

  const updateLead = useCallback((id, updates) => {
    let updatedLead;
    setLeads((prev) =>
      (Array.isArray(prev) ? prev : []).map((lead) => {
        if (lead.id !== id) return lead;
        updatedLead = { ...lead, ...updates, id: lead.id, createdAt: lead.createdAt };
        return updatedLead;
      })
    );
    return updatedLead;
  }, [setLeads]);

  const deleteLead = useCallback((id) => {
    let removed = false;
    setLeads((prev) => {
      const next = (Array.isArray(prev) ? prev : []).filter((lead) => {
        if (lead.id === id) { removed = true; return false; }
        return true;
      });
      return next;
    });
    return removed;
  }, [setLeads]);

  const getLeadById = useCallback(
    (id) => (Array.isArray(leads) ? leads : []).find((lead) => lead.id === id),
    [leads]
  );

  const value = useMemo(
    () => ({ leads: Array.isArray(leads) ? leads : [], addLead, updateLead, deleteLead, getLeadById }),
    [leads, addLead, updateLead, deleteLead, getLeadById]
  );

  return (
    <LeadContext.Provider value={value}>
      {children}
    </LeadContext.Provider>
  );
}

export function useLeads() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider.');
  }
  return context;
}
