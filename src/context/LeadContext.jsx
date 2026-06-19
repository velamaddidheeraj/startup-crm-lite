import React, { createContext, useContext, useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { sampleLeads } from '../data/sampleLeads';

/**
 * @typedef {'New' | 'Contacted' | 'Meeting Scheduled' | 'Proposal Sent' | 'Won' | 'Lost'} LeadStatus
 */

/**
 * @typedef {'Website' | 'Referral' | 'LinkedIn' | 'Cold Call' | 'Email Campaign' | 'Other'} LeadSource
 */

/**
 * @typedef {Object} Lead
 * @property {string}     id        - Unique identifier (UUID string)
 * @property {string}     name      - Contact full name
 * @property {string}     company   - Company name
 * @property {string}     email     - Contact email address
 * @property {string}     phone     - Contact phone number
 * @property {LeadStatus} status    - Current pipeline stage
 * @property {LeadSource} source    - Lead acquisition source
 * @property {string}     createdAt - ISO 8601 timestamp of when the lead was created
 */

/**
 * The localStorage key under which the leads array is persisted.
 * Changing this key will cause all users to lose their stored data, so treat
 * it as a stable constant.
 *
 * @constant {string}
 */
const STORAGE_KEY = 'startup-crm-leads';

/** @type {Record<string, LeadStatus>} */
const STATUS_MIGRATION = {
  Qualified: 'Meeting Scheduled',
  Proposal: 'Proposal Sent',
};

/**
 * Normalizes a raw lead object from localStorage into the canonical Lead shape.
 * Handles legacy field names and applies status migrations for older stored data.
 *
 * @param {Object} raw - Raw lead object from storage or legacy data
 * @returns {Lead} Normalized lead object
 */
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

/**
 * Generates a unique identifier using crypto.randomUUID when available,
 * falling back to a timestamp-based string.
 *
 * @returns {string} Unique ID string
 */
function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return String(Date.now());
}

/** @type {React.Context<null | Object>} */
export const LeadContext = createContext(null);

/**
 * LeadProvider component supplies global lead state and CRUD operations to the app.
 *
 * Persistence is handled entirely by `useLocalStorage` — no manual
 * `useEffect` / `localStorage.setItem` wiring is needed here.  On first
 * load, if the key `'startup-crm-leads'` is absent, `sampleLeads` is used
 * as the initial value so the UI is never empty.
 *
 * @param {Object}           props          - Component properties
 * @param {React.ReactNode}  props.children - Child components to wrap
 * @returns {React.JSX.Element} The provider element
 */
export function LeadProvider({ children }) {
  // Drop-in replacement for useState — reads from / writes to localStorage
  // automatically.  sampleLeads acts as the default when the key is missing.
  const [leads, setLeads] = useLocalStorage(STORAGE_KEY, sampleLeads);

  // Normalize leads on first read in case older data lives in storage.
  // We derive a normalized copy without touching state so we don't cause
  // an extra render on every mount.
  const normalizedLeads = useMemo(
    () => (Array.isArray(leads) ? leads.map(normalizeLead) : sampleLeads),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [] // run only once — normalization is only needed for legacy stored data
  );

  // Keep the stored value in sync with the normalized result on first mount
  // (only if the stored array actually differs from the raw leads).
  React.useEffect(() => {
    if (Array.isArray(leads) && leads.length > 0) {
      // Only overwrite if normalization produced a different result
      const firstRaw = JSON.stringify(leads[0]);
      const firstNorm = JSON.stringify(normalizeLead(leads[0]));
      if (firstRaw !== firstNorm) {
        setLeads(leads.map(normalizeLead));
      }
    }
    // We intentionally run this only once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Adds a new lead to the front of the collection with a generated ID and
   * an auto-set `createdAt` timestamp.
   *
   * @param {Omit<Lead, 'id' | 'createdAt'>} leadData - Lead fields excluding id and createdAt
   * @returns {Lead} The newly created lead object
   */
  const addLead = useCallback((leadData) => {
    const newLead = {
      ...leadData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...(Array.isArray(prev) ? prev : [])]);
    return newLead;
  }, [setLeads]);

  /**
   * Updates an existing lead by ID with partial or full field changes.
   *
   * @param {string}                              id      - Unique identifier of the lead to update
   * @param {Partial<Omit<Lead, 'id' | 'createdAt'>>} updates - Fields to merge into the lead
   * @returns {Lead | undefined} The updated lead, or undefined if not found
   */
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

  /**
   * Removes a lead from the collection by ID.
   *
   * @param {string} id - Unique identifier of the lead to delete
   * @returns {boolean} True if a lead was removed, false if not found
   */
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

  /**
   * Retrieves a single lead by its unique ID.
   *
   * @param {string} id - Unique identifier of the lead to find
   * @returns {Lead | undefined} The matching lead, or undefined if not found
   */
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

/**
 * Custom hook to access lead state and CRUD operations from LeadContext.
 *
 * @returns {{ leads: Lead[], addLead: Function, updateLead: Function, deleteLead: Function, getLeadById: Function }}
 * @throws {Error} If called outside of a LeadProvider
 */
export function useLeads() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider. Wrap your app with <LeadProvider>.');
  }
  return context;
}
