/**
 * @file analyticsColors.js
 * @description Centralised colour palette for all analytics charts and KPI cards.
 * Import from here — never hard-code colours inside chart components.
 */

/** Pipeline status → hex fill colour mapping */
export const STATUS_COLORS = {
  New: '#94A3B8',
  Contacted: '#2563EB',
  'Meeting Scheduled': '#F59E0B',
  'Proposal Sent': '#7C3AED',
  Won: '#22C55E',
  Lost: '#EF4444',
};

/** Short-label aliases used on chart axes and legends */
export const STATUS_LABELS = {
  New: 'New',
  Contacted: 'Contacted',
  'Meeting Scheduled': 'Meeting',
  'Proposal Sent': 'Proposal',
  Won: 'Won',
  Lost: 'Lost',
};

/** Canonical iteration order for funnel / pie stages */
export const STATUS_ORDER = [
  'New',
  'Contacted',
  'Meeting Scheduled',
  'Proposal Sent',
  'Won',
  'Lost',
];

/** Lead acquisition source colours */
export const SOURCE_COLORS = {
  Website: '#6366F1',
  Referral: '#22C55E',
  LinkedIn: '#2563EB',
  'Cold Call': '#F59E0B',
  'Email Campaign': '#EC4899',
  Other: '#94A3B8',
};

/** Gradient stop colours for area / revenue charts */
export const GRADIENT = {
  revenue: { start: '#22C55E', end: '#16A34A' },
  forecast: { start: '#6366F1', end: '#4F46E5' },
};

/** Heatmap intensity scale (0 → max) */
export const HEATMAP_SCALE = [
  '#F1F5F9', // 0  – empty
  '#BFDBFE', // 1
  '#93C5FD', // 2
  '#60A5FA', // 3
  '#2563EB', // 4
  '#1D4ED8', // 5+
];
