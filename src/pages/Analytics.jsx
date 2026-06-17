// Import React library
import React from 'react';
// Import lucide-react icons for analytics summaries
import { BarChart3, TrendingUp, Users, ShoppingBag, ArrowUpRight, Globe, Star, Sparkles } from 'lucide-react';
// Import Recharts components for statistical visual charts
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Legend } from 'recharts';

// Mock data: Lead Acquisition sources breakdown metrics
const leadSourcesData = [
  { name: 'Google Search', count: 420, value: 35700, color: '#6366f1' }, // Indigo
  { name: 'LinkedIn', count: 310, value: 37200, color: '#a78bfa' },    // Purple
  { name: 'Referral', count: 240, value: 24000, color: '#34d399' },    // Emerald
  { name: 'Cold Outreach', count: 180, value: 27000, color: '#fbbf24' },// Amber
  { name: 'Direct Traffic', count: 98, value: 7840, color: '#f87171' },  // Red
];

// Mock data: Lead distribution by sales cycle funnel status
const leadStatusDistribution = [
  { name: 'New Inquiries', value: 120, color: '#3b82f6' },   // Blue
  { name: 'Contacted', value: 280, color: '#f59e0b' },      // Amber
  { name: 'Qualified Lead', value: 340, color: '#6366f1' }, // Indigo
  { name: 'Proposal Active', value: 160, color: '#8b5cf6' },// Violet
  { name: 'Won Accounts', value: 300, color: '#10b981' },   // Emerald
  { name: 'Lost Opportunities', value: 48, color: '#ef4444' }, // Red
];

// Definition of the Analytics page component
export default function Analytics() {
  
  // Custom tooltips styling for the charts hover indicators
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-950/95 border border-slate-800 text-white p-3 rounded-xl shadow-xl">
          <p className="text-xs font-bold text-slate-400 mb-1">{label || payload[0].name}</p>
          <div className="flex items-center gap-1.5 text-sm font-semibold">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: payload[0].payload.color || payload[0].color }}></span>
            <span>{payload[0].name}: {payload[0].value.toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    // Page spacing outer grid wrapper
    <div className="space-y-8 animate-fade-in">
      
      {/* Page header and descriptors */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Analytics Insights
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Analyze conversion rates, lead demographics, and pipeline channel performance.
          </p>
        </div>
        
        {/* Dynamic header download buttons mock */}
        <button className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          Generate AI Report
        </button>
      </div>

      {/* Analytics micro highlight banner grids */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Banner 1: Best Performing Channel */}
        <div className="bg-gradient-to-br from-indigo-500/10 to-violet-500/10 dark:from-indigo-950/20 dark:to-violet-950/20 border border-indigo-100 dark:border-indigo-950/40 p-6 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">Top Acquisition Channel</span>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">LinkedIn Outreach</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
              Yields highest average deal value: <b className="text-indigo-600 dark:text-indigo-400">$120/lead</b>
            </p>
          </div>
          <div className="p-3 bg-indigo-500 text-white rounded-xl">
            <Globe className="w-5 h-5" />
          </div>
        </div>

        {/* Banner 2: Win-Loss Ratio */}
        <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 dark:from-emerald-950/20 dark:to-teal-950/20 border border-emerald-100 dark:border-emerald-950/40 p-6 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">Sales Close Ratio</span>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">86.2% Wins</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
              <span>Up 2.8% since last quarter close cycle</span>
            </p>
          </div>
          <div className="p-3 bg-emerald-500 text-white rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* Banner 3: Average Customer Valuation */}
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-100 dark:border-amber-950/40 p-6 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wide">Average Account Value</span>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">$10,750 USD</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Target enterprise deals segment reached</span>
            </p>
          </div>
          <div className="p-3 bg-amber-500 text-white rounded-xl">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Grid container: Split analytics graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side: Lead Acquisition Sources Bar Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-500" /> Lead Generation Sources
            </h2>
            <p className="text-xs text-slate-450 dark:text-slate-500 mt-1">Total leads count attributed to individual channel metrics</p>
          </div>

          {/* Bar Chart responsive wrapper */}
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadSourcesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(203, 213, 225, 0.15)" />
                <XAxis dataKey="name" stroke="rgba(148, 163, 184, 0.7)" style={{ fontSize: '11px', fontWeight: 550 }} tickLine={false} />
                <YAxis stroke="rgba(148, 163, 184, 0.7)" style={{ fontSize: '11px' }} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }} />
                {/* Rounded Bar component */}
                <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={32}>
                  {leadSourcesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Side: Lead Status Distribution Donut Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" /> Funnel Status Distribution
            </h2>
            <p className="text-xs text-slate-450 dark:text-slate-500 mt-1">Distribution of active leads across all stages of the CRM pipeline</p>
          </div>

          {/* Pie Chart / Donut Chart responsive viewport */}
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={leadStatusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={65} // Internal spacing to make it a Donut chart
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {leadStatusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  align="center"
                  iconSize={10} 
                  iconType="circle"
                  wrapperStyle={{ fontSize: '11px', fontWeight: 550 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
