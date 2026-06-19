import React from 'react';
import { Users, Target, TrendingUp, DollarSign, Clock, TrendingDown } from 'lucide-react';
import { formatINR, formatGrowth } from '../../utils/analyticsHelpers';

/** Single KPI tile */
const KpiCard = React.memo(function KpiCard({
  icon: Icon,
  label,
  value,
  sub,
  growth,
  accentClass,
  iconBgClass,
}) {
  const isPos = growth >= 0;
  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-5 flex flex-col gap-3 transition-colors duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl transition-colors duration-200 ${iconBgClass}`}>
          <Icon className={`w-5 h-5 transition-colors duration-200 ${accentClass}`} />
        </div>
        {growth !== undefined && (
          <span
            className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-lg transition-colors duration-200
              ${isPos ? 'bg-emerald-950/30 text-emerald-400 light:bg-emerald-50 light:text-emerald-600'
                      : 'bg-rose-950/30 text-rose-400 light:bg-rose-50 light:text-rose-600'}`}
          >
            {isPos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {formatGrowth(growth)}
          </span>
        )}
      </div>
      <div>
        <p className="text-[11px] font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider transition-colors duration-200">
          {label}
        </p>
        <p className="text-2xl font-extrabold text-white light:text-slate-900 tracking-tight mt-0.5 transition-colors duration-200">
          {value}
        </p>
        {sub && (
          <p className="text-[11px] text-slate-400 light:text-slate-500 mt-1 transition-colors duration-200">{sub}</p>
        )}
      </div>
    </div>
  );
});

/**
 * Six-KPI summary row derived from the memoised `kpis` object.
 *
 * @param {{ kpis: Object }} props
 */
const StatsCards = React.memo(function StatsCards({ kpis }) {
  const cards = [
    {
      icon: Users,
      label: 'Total Leads',
      value: kpis.totalLeads,
      growth: kpis.totalLeadsGrowth,
      sub: 'in selected period',
      iconBgClass: 'bg-blue-955/40 light:bg-blue-50',
      accentClass: 'text-blue-400 light:text-blue-600',
    },
    {
      icon: Target,
      label: 'Conversion Rate',
      value: `${kpis.conversionRate}%`,
      sub: 'Won / Total Leads',
      iconBgClass: 'bg-emerald-955/40 light:bg-emerald-50',
      accentClass: 'text-emerald-400 light:text-emerald-600',
    },
    {
      icon: DollarSign,
      label: 'Pipeline Value',
      value: formatINR(kpis.pipelineValue),
      sub: 'active deal value',
      iconBgClass: 'bg-violet-955/40 light:bg-violet-50',
      accentClass: 'text-violet-400 light:text-violet-600',
    },
    {
      icon: TrendingUp,
      label: 'Won Revenue',
      value: formatINR(kpis.wonRevenue),
      sub: 'closed deals total',
      iconBgClass: 'bg-green-955/40 light:bg-green-50',
      accentClass: 'text-green-400 light:text-green-600',
    },
    {
      icon: Clock,
      label: 'Avg. Sales Cycle',
      value: kpis.avgSalesCycleDays > 0 ? `${kpis.avgSalesCycleDays}d` : 'N/A',
      sub: 'created → won',
      iconBgClass: 'bg-amber-955/40 light:bg-amber-50',
      accentClass: 'text-amber-400 light:text-amber-600',
    },
    {
      icon: TrendingDown,
      label: 'Lost Rate',
      value: `${kpis.lostRate}%`,
      sub: 'Lost / Total Leads',
      iconBgClass: 'bg-rose-955/40 light:bg-rose-50',
      accentClass: 'text-rose-400 light:text-rose-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((c) => (
        <KpiCard key={c.label} {...c} />
      ))}
    </div>
  );
});

export default StatsCards;
