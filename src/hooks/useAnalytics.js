import { useState, useMemo, useCallback } from 'react';
import {
  filterLeadsByRange,
  getKPIs,
  getStatusDistribution,
  getFunnelData,
  getMonthlyLeads,
  getConversionByMonth,
  getRevenueByMonth,
  getLeadSourceStats,
  getSalesVelocity,
  getForecastRevenue,
  getTopPerformers,
  getActivityHeatmapData,
} from '../utils/analyticsHelpers';

/**
 * @typedef {'7d'|'30d'|'90d'|'1y'|'all'} RangeKey
 */

const RANGE_DAYS = {
  '7d':  7,
  '30d': 30,
  '90d': 90,
  '1y':  365,
  'all': 0,
};

/**
 * Central analytics hook — applies a time-range filter to the raw leads
 * array from LeadContext and memoises every derived dataset so charts never
 * recompute unless `leads` or `range` actually changes.
 *
 * @param {Array} leads - Raw leads array from useLeads()
 * @returns {{
 *   range:              RangeKey,
 *   setRange:           (key: RangeKey) => void,
 *   filtered:           Array,
 *   kpis:               Object,
 *   statusData:         Array,
 *   funnelData:         Array,
 *   monthlyLeads:       Array,
 *   conversionData:     Array,
 *   revenueData:        Array,
 *   sourceData:         Array,
 *   velocity:           Object,
 *   forecast:           Object,
 *   topPerformers:      Array,
 *   heatmapData:        Array,
 *   isEmpty:            boolean,
 * }}
 */
export function useAnalytics(leads) {
  const [range, setRange] = useState('all');

  const days     = RANGE_DAYS[range] ?? 0;
  const prevDays = days > 0 ? days * 2 : 0;

  // Current-period and previous-period filtered arrays
  const filtered  = useMemo(() => filterLeadsByRange(leads, days),     [leads, days]);
  const previous  = useMemo(() => {
    if (!days) return [];
    const cutoff  = Date.now() - days * 86_400_000;
    const prevCut = cutoff - days * 86_400_000;
    return (Array.isArray(leads) ? leads : []).filter((l) => {
      const d = l.createdAt ? new Date(l.createdAt).getTime() : 0;
      return d >= prevCut && d < cutoff;
    });
  }, [leads, days]);

  const kpis           = useMemo(() => getKPIs(filtered, previous),            [filtered, previous]);
  const statusData     = useMemo(() => getStatusDistribution(filtered),        [filtered]);
  const funnelData     = useMemo(() => getFunnelData(filtered),                [filtered]);
  const monthlyLeads   = useMemo(() => getMonthlyLeads(filtered, 6),          [filtered]);
  const conversionData = useMemo(() => getConversionByMonth(filtered, 6),     [filtered]);
  const revenueData    = useMemo(() => getRevenueByMonth(filtered, 6),        [filtered]);
  const sourceData     = useMemo(() => getLeadSourceStats(filtered),          [filtered]);
  const velocity       = useMemo(() => getSalesVelocity(filtered),            [filtered]);
  const forecast       = useMemo(() => getForecastRevenue(filtered, 6),       [filtered]);
  const topPerformers  = useMemo(() => getTopPerformers(filtered),            [filtered]);
  const heatmapData    = useMemo(() => getActivityHeatmapData(leads, 13),     [leads]);

  const handleSetRange = useCallback((key) => setRange(key), []);
  const isEmpty        = !Array.isArray(leads) || leads.length === 0;

  return {
    range,
    setRange: handleSetRange,
    filtered,
    kpis,
    statusData,
    funnelData,
    monthlyLeads,
    conversionData,
    revenueData,
    sourceData,
    velocity,
    forecast,
    topPerformers,
    heatmapData,
    isEmpty,
  };
}
