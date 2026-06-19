import React, { Suspense } from 'react';
import { Sparkles, Calendar } from 'lucide-react';

import { useLeads } from '../context/LeadContext';
import { useAnalytics } from '../hooks/useAnalytics';

import AnalyticsFilters from '../components/analytics/AnalyticsFilters';
import StatsCards from '../components/analytics/StatsCards';
import PieChartCard from '../components/analytics/PieChartCard';
import FunnelChartCard from '../components/analytics/FunnelChartCard';
import BarChartCard from '../components/analytics/BarChartCard';
import LineChartCard from '../components/analytics/LineChartCard';
import RevenueChartCard from '../components/analytics/RevenueChartCard';
import LeadSourceChart from '../components/analytics/LeadSourceChart';
import SalesVelocityCard from '../components/analytics/SalesVelocityCard';
import ForecastCard from '../components/analytics/ForecastCard';
import ActivityHeatmap from '../components/analytics/ActivityHeatmap';
import TopPerformersCard from '../components/analytics/TopPerformersCard';
import EmptyAnalyticsState from '../components/analytics/EmptyAnalyticsState';
import LoadingSkeleton from '../components/analytics/LoadingSkeleton';

/**
 * Analytics page — complete dashboard with filters, KPIs, and all charts.
 */
export default function Analytics() {
  const { leads } = useLeads();
  const analyticsData = useAnalytics(leads);
  
  const {
    range,
    setRange,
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
  } = analyticsData;

  if (isEmpty && range === 'all') {
    return <EmptyAnalyticsState />;
  }

  return (
    <div className="space-y-8 animate-fade-in pb-8">

      {/* ------------------------------------------------------------------ */}
      {/* Page header                                                          */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white light:text-slate-900 tracking-tight transition-colors duration-200">
            Analytics Dashboard
          </h1>
          <p className="text-slate-400 light:text-slate-500 mt-1 text-sm transition-colors duration-200">
            Track sales performance and growth trends.
          </p>
        </div>

        <div className="flex flex-col items-end gap-3">
          <AnalyticsFilters range={range} setRange={setRange} />
          
          <button
            className="
              inline-flex items-center gap-2
              bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200
              hover:bg-slate-800/60 light:hover:bg-slate-50
              text-slate-200 light:text-slate-700 font-semibold
              px-4 py-2 rounded-xl shadow-sm hover:shadow
              transition-colors duration-200 text-sm cursor-pointer
            "
            type="button"
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Export Report
          </button>
        </div>
      </div>

      <Suspense fallback={<LoadingSkeleton />}>
        {/* ------------------------------------------------------------------ */}
        {/* Summary KPI tiles                                                    */}
        {/* ------------------------------------------------------------------ */}
        <StatsCards kpis={kpis} />

        {/* ------------------------------------------------------------------ */}
        {/* Row 1: Pie Chart & Funnel Chart                                     */}
        {/* ------------------------------------------------------------------ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PieChartCard data={statusData} />
          <FunnelChartCard data={funnelData} />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Row 2: Bar Chart & Line Chart                                       */}
        {/* ------------------------------------------------------------------ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartCard data={monthlyLeads} />
          <LineChartCard data={conversionData} />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Row 3: Revenue Chart & Lead Source Chart                            */}
        {/* ------------------------------------------------------------------ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueChartCard data={revenueData} />
          <LeadSourceChart data={sourceData} />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Row 4: Heatmap & Top Performers                                     */}
        {/* ------------------------------------------------------------------ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ActivityHeatmap data={heatmapData} />
          <TopPerformersCard data={topPerformers} />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Row 5: Forecast & Sales Velocity                                    */}
        {/* ------------------------------------------------------------------ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ForecastCard forecast={forecast} />
          <SalesVelocityCard velocity={velocity} prevVelocity={{ velocityPerDay: 0 }} />
        </div>
      </Suspense>

      {/* ------------------------------------------------------------------ */}
      {/* Footer note                                                          */}
      {/* ------------------------------------------------------------------ */}
      <p className="text-center text-xs text-slate-500 light:text-slate-400 pt-4 transition-colors duration-200">
        All charts reflect your locally stored lead data — changes are reflected instantly.
      </p>

    </div>
  );
}
