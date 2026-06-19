import React from 'react';

/** Animated pulse skeleton for a single card slot */
function CardSkeleton({ className = 'h-36' }) {
  return (
    <div className={`bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 p-6 ${className} animate-pulse transition-colors duration-200`}>
      <div className="h-3 w-24 bg-slate-800 light:bg-slate-200 rounded-full mb-4 transition-colors duration-200" />
      <div className="h-8 w-32 bg-slate-800 light:bg-slate-200 rounded-lg mb-3 transition-colors duration-200" />
      <div className="h-2.5 w-20 bg-slate-750 light:bg-slate-100 rounded-full transition-colors duration-200" />
    </div>
  );
}

/** Animated pulse skeleton for a chart card */
function ChartSkeleton({ className = 'h-72' }) {
  return (
    <div className={`bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 p-6 ${className} flex flex-col gap-4 animate-pulse transition-colors duration-200`}>
      <div className="flex items-center justify-between">
        <div className="h-4 w-36 bg-slate-800 light:bg-slate-200 rounded-full transition-colors duration-200" />
        <div className="h-3 w-16 bg-slate-750 light:bg-slate-100 rounded-full transition-colors duration-200" />
      </div>
      <div className="flex-1 flex items-end gap-3 pt-4">
        {[60, 80, 45, 90, 55, 70].map((h, i) => (
          <div
            key={i}
            className="flex-1 bg-slate-800 light:bg-slate-100 rounded-t-lg transition-colors duration-200"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Full analytics page loading skeleton — mirrors the real page layout.
 */
const LoadingSkeleton = React.memo(function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
      </div>
      
      {/* Row 1: Pie Chart & Funnel Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
      
      {/* Row 2: Bar Chart & Line Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>

      {/* Row 3: Revenue Chart & Lead Source Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>

      {/* Row 4: Heatmap & Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>

      {/* Row 5: Forecast & Sales Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    </div>
  );
});

export default LoadingSkeleton;
