/**
 * @file analyticsHelpers.js
 * @description Pure, memoization-friendly data-transformation helpers for the
 * Analytics dashboard. All functions are side-effect free and defensively
 * handle null / malformed lead records — safe with 0–10 000+ leads.
 */

import {
  STATUS_ORDER,
  STATUS_LABELS,
  STATUS_COLORS,
  SOURCE_COLORS,
} from '../constants/analyticsColors';

// ─── Internal utilities ──────────────────────────────────────────────────────

const SHORT_MONTHS = [
  'Jan','Feb','Mar','Apr','May','Jun',
  'Jul','Aug','Sep','Oct','Nov','Dec',
];

function monthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function parseDate(str) {
  if (!str) return null;
  const d = new Date(str);
  return isNaN(d.getTime()) ? null : d;
}

function safeNum(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n;
}

function trailingMonthKeys(n) {
  const now = new Date();
  const keys = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    keys.push(monthKey(d));
  }
  return keys;
}

function monthLabelFromKey(key) {
  return SHORT_MONTHS[parseInt(key.split('-')[1], 10) - 1];
}

// ─── Range filter ─────────────────────────────────────────────────────────────

/**
 * @param {Array}  leads
 * @param {number} days  0 = all time
 */
export function filterLeadsByRange(leads, days) {
  if (!Array.isArray(leads)) return [];
  if (!days || days === 0) return leads;
  const cutoff = Date.now() - days * 86_400_000;
  return leads.filter((l) => {
    const d = parseDate(l.createdAt);
    return d && d.getTime() >= cutoff;
  });
}

// ─── KPIs ────────────────────────────────────────────────────────────────────

export function getKPIs(current, previous) {
  const safe = Array.isArray(current) ? current : [];
  const prev = Array.isArray(previous) ? previous : [];

  const total  = safe.length;
  const won    = safe.filter((l) => l.status === 'Won');
  const lost   = safe.filter((l) => l.status === 'Lost');
  const active = safe.filter((l) => l.status !== 'Won' && l.status !== 'Lost');

  const conversionRate = total > 0 ? (won.length / total) * 100 : 0;
  const lostRate       = total > 0 ? (lost.length / total) * 100 : 0;
  const pipelineValue  = active.reduce((s, l) => s + safeNum(l.value), 0);
  const wonRevenue     = won.reduce((s, l) => s + safeNum(l.value), 0);

  const cycleDays = won
    .map((l) => {
      const c = parseDate(l.createdAt);
      const w = parseDate(l.wonAt);
      return c && w ? Math.max(0, Math.floor((w - c) / 86_400_000)) : null;
    })
    .filter((d) => d !== null);

  const avgSalesCycleDays =
    cycleDays.length > 0
      ? Math.round(cycleDays.reduce((a, b) => a + b, 0) / cycleDays.length)
      : 0;

  const prevTotal = prev.length;
  const totalLeadsGrowth =
    prevTotal > 0
      ? parseFloat((((total - prevTotal) / prevTotal) * 100).toFixed(1))
      : total > 0 ? 100 : 0;

  return {
    totalLeads: total,
    conversionRate: parseFloat(conversionRate.toFixed(1)),
    pipelineValue,
    wonRevenue,
    avgSalesCycleDays,
    lostRate: parseFloat(lostRate.toFixed(1)),
    totalLeadsGrowth,
  };
}

// ─── Status distribution ──────────────────────────────────────────────────────

export function getStatusDistribution(leads) {
  if (!Array.isArray(leads) || leads.length === 0) return [];
  const counts = {};
  for (const l of leads) counts[l.status] = (counts[l.status] || 0) + 1;
  const total = leads.length;
  return STATUS_ORDER
    .filter((s) => counts[s] > 0)
    .map((s) => ({
      name: s,
      shortName: STATUS_LABELS[s] || s,
      value: counts[s],
      percentage: parseFloat(((counts[s] / total) * 100).toFixed(1)),
      color: STATUS_COLORS[s] || '#94A3B8',
    }));
}

// ─── Funnel ───────────────────────────────────────────────────────────────────

export function getFunnelData(leads) {
  if (!Array.isArray(leads) || leads.length === 0) return [];
  const stages = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won'];
  const counts = {};
  for (const l of leads) counts[l.status] = (counts[l.status] || 0) + 1;
  const top = Math.max(counts['New'] || 0, 1);

  return stages.map((s, i) => {
    const value    = counts[s] || 0;
    const prevVal  = i === 0 ? top : Math.max(counts[stages[i - 1]] || 0, 1);
    return {
      name: STATUS_LABELS[s] || s,
      fullName: s,
      value,
      fill: STATUS_COLORS[s] || '#94A3B8',
      conversionRate: parseFloat(((value / top) * 100).toFixed(1)),
      dropOff: parseFloat((100 - (value / prevVal) * 100).toFixed(1)),
    };
  });
}

// ─── Monthly leads ────────────────────────────────────────────────────────────

export function getMonthlyLeads(leads, months = 6) {
  const keys    = trailingMonthKeys(months);
  const buckets = Object.fromEntries(keys.map((k) => [k, 0]));
  if (Array.isArray(leads)) {
    for (const l of leads) {
      const d = parseDate(l.createdAt);
      if (!d) continue;
      const k = monthKey(d);
      if (k in buckets) buckets[k]++;
    }
  }
  return keys.map((k) => ({ key: k, label: monthLabelFromKey(k), count: buckets[k] }));
}

// ─── Conversion by month ──────────────────────────────────────────────────────

export function getConversionByMonth(leads, months = 6) {
  const keys = trailingMonthKeys(months);
  const data  = Object.fromEntries(keys.map((k) => [k, { won: 0, total: 0 }]));
  if (Array.isArray(leads)) {
    for (const l of leads) {
      const d = parseDate(l.createdAt);
      if (!d) continue;
      const k = monthKey(d);
      if (!(k in data)) continue;
      data[k].total++;
      if (l.status === 'Won') data[k].won++;
    }
  }
  return keys.map((k) => {
    const { won, total } = data[k];
    return {
      label: monthLabelFromKey(k),
      rate: total > 0 ? parseFloat(((won / total) * 100).toFixed(1)) : 0,
      won,
      total,
    };
  });
}

// ─── Revenue by month ─────────────────────────────────────────────────────────

export function getRevenueByMonth(leads, months = 6) {
  const keys = trailingMonthKeys(months);
  const data = Object.fromEntries(keys.map((k) => [k, { revenue: 0, count: 0 }]));
  if (Array.isArray(leads)) {
    for (const l of leads) {
      if (l.status !== 'Won') continue;
      const d = parseDate(l.wonAt) || parseDate(l.createdAt);
      if (!d) continue;
      const k = monthKey(d);
      if (!(k in data)) continue;
      data[k].revenue += safeNum(l.value);
      data[k].count++;
    }
  }
  return keys.map((k) => ({
    label: monthLabelFromKey(k),
    revenue: data[k].revenue,
    count: data[k].count,
  }));
}

// ─── Scalar KPI helpers ───────────────────────────────────────────────────────

export function getPipelineValue(leads) {
  if (!Array.isArray(leads)) return 0;
  return leads.filter((l) => l.status !== 'Won' && l.status !== 'Lost')
              .reduce((s, l) => s + safeNum(l.value), 0);
}

export function getWonRevenue(leads) {
  if (!Array.isArray(leads)) return 0;
  return leads.filter((l) => l.status === 'Won').reduce((s, l) => s + safeNum(l.value), 0);
}

export function getAverageSalesCycle(leads) {
  if (!Array.isArray(leads)) return 0;
  const days = leads
    .filter((l) => l.status === 'Won')
    .map((l) => {
      const c = parseDate(l.createdAt);
      const w = parseDate(l.wonAt);
      return c && w ? Math.max(0, Math.floor((w - c) / 86_400_000)) : null;
    })
    .filter((d) => d !== null);
  return days.length > 0 ? Math.round(days.reduce((a, b) => a + b, 0) / days.length) : 0;
}

export function getLostRate(leads) {
  if (!Array.isArray(leads) || leads.length === 0) return 0;
  return parseFloat(((leads.filter((l) => l.status === 'Lost').length / leads.length) * 100).toFixed(1));
}

// ─── Lead source stats ────────────────────────────────────────────────────────

export function getLeadSourceStats(leads) {
  if (!Array.isArray(leads) || leads.length === 0) return [];
  const counts = {};
  for (const l of leads) {
    const src = l.source || 'Other';
    counts[src] = (counts[src] || 0) + 1;
  }
  const total = leads.length;
  return Object.entries(counts)
    .map(([source, count]) => ({
      source,
      count,
      percentage: parseFloat(((count / total) * 100).toFixed(1)),
      color: SOURCE_COLORS[source] || '#94A3B8',
    }))
    .sort((a, b) => b.count - a.count);
}

// ─── Sales velocity ───────────────────────────────────────────────────────────

export function getSalesVelocity(leads) {
  if (!Array.isArray(leads) || leads.length === 0)
    return { velocityPerDay: 0, velocityFormatted: '₹0' };

  const won     = leads.filter((l) => l.status === 'Won');
  const opps    = leads.filter((l) => l.status !== 'Lost').length;
  const winRate = leads.length > 0 ? won.length / leads.length : 0;
  const wonVals = won.map((l) => safeNum(l.value)).filter(Boolean);
  const avgDeal = wonVals.length > 0 ? wonVals.reduce((a, b) => a + b, 0) / wonVals.length : 0;
  const cycle   = getAverageSalesCycle(leads) || 1;
  const velo    = Math.round((opps * winRate * avgDeal) / cycle);
  return { velocityPerDay: velo, velocityFormatted: formatINR(velo) };
}

// ─── Forecast ─────────────────────────────────────────────────────────────────

export function getForecastRevenue(leads, months = 6) {
  const monthly  = getRevenueByMonth(leads, months);
  const values   = monthly.map((m) => m.revenue);
  const withData = values.filter((v) => v > 0);
  if (withData.length === 0) return { forecastRevenue: 0, confidence: 0, trend: 'flat' };

  const avg    = withData.reduce((a, b) => a + b, 0) / withData.length;
  const last   = values[values.length - 1];
  const prev   = values[values.length - 2] ?? avg;
  const trend  = last > prev * 1.05 ? 'up' : last < prev * 0.95 ? 'down' : 'flat';
  const factor = trend === 'up' ? 1.12 : trend === 'down' ? 0.9 : 1.0;

  return {
    forecastRevenue: Math.round(avg * factor),
    confidence: Math.min(95, Math.max(50, 60 + withData.length * 5)),
    trend,
  };
}

// ─── Top performers ───────────────────────────────────────────────────────────

export function getTopPerformers(leads) {
  if (!Array.isArray(leads) || leads.length === 0) return [];
  const stats = {};
  for (const l of leads) {
    const owner = l.owner || 'Unassigned';
    if (!stats[owner]) stats[owner] = { owner, wonRevenue: 0, wonCount: 0, total: 0 };
    stats[owner].total++;
    if (l.status === 'Won') {
      stats[owner].wonRevenue += safeNum(l.value);
      stats[owner].wonCount++;
    }
  }
  return Object.values(stats)
    .map((s) => ({
      ...s,
      convRate: s.total > 0 ? parseFloat(((s.wonCount / s.total) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.wonRevenue - a.wonRevenue);
}

// ─── Activity heatmap ─────────────────────────────────────────────────────────

export function getActivityHeatmapData(leads, weeks = 13) {
  const today  = new Date();
  today.setHours(23, 59, 59, 999);
  const counts = {};
  if (Array.isArray(leads)) {
    for (const l of leads) {
      const d = parseDate(l.createdAt);
      if (!d) continue;
      const key = d.toISOString().slice(0, 10);
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  const totalDays = weeks * 7;
  const start     = new Date(today);
  start.setDate(start.getDate() - totalDays + 1);

  return Array.from({ length: totalDays }, (_, i) => {
    const date    = new Date(start);
    date.setDate(start.getDate() + i);
    const dateStr = date.toISOString().slice(0, 10);
    const count   = counts[dateStr] || 0;
    return { date: new Date(date), dateStr, count, level: Math.min(5, count) };
  });
}

// ─── Formatting utilities ─────────────────────────────────────────────────────

export function formatINR(value) {
  const n = Number(value) || 0;
  if (n >= 10_00_000) return `₹${(n / 10_00_000).toFixed(1)}L`;
  if (n >= 1_000)     return `₹${n.toLocaleString('en-IN')}`;
  return `₹${n}`;
}

export function formatGrowth(pct) {
  const sign = pct >= 0 ? '+' : '';
  return `${sign}${Number(pct).toFixed(1)}%`;
}
