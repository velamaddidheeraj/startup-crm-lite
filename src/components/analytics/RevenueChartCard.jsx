import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { IndianRupee } from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

function RevenueTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-800 light:bg-white light:border-slate-200 text-slate-100 light:text-slate-850 px-3.5 py-2.5 rounded-xl shadow-2xl text-xs transition-colors duration-200">
      <p className="font-bold text-slate-400 light:text-slate-500 mb-1.5">{label} Revenue</p>
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
        <span className="font-semibold text-slate-100 light:text-slate-900">{formatINR(payload[0].value)}</span>
      </div>
      <p className="text-slate-400 light:text-slate-500 pl-4">
        {payload[0].payload.count} deal{payload[0].payload.count !== 1 ? 's' : ''} closed
      </p>
    </div>
  );
}

/**
 * Revenue area chart — shows only Won-deal revenue grouped by won month.
 * @param {{ data: Array }} props
 */
const RevenueChartCard = React.memo(function RevenueChartCard({ data }) {
  if (!Array.isArray(data) || !data.length) return null;

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-emerald-950/40 light:bg-emerald-50 transition-colors duration-200">
            <IndianRupee className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-600" />
          </span>
          Revenue Trend
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-0.5 ml-0.5 transition-colors duration-200">
          Monthly won-deal revenue (last 6 months)
        </p>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -4, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#22C55E" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#22C55E" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.1)" />
            <XAxis
              dataKey="label" axisLine={false} tickLine={false}
              tick={{ fontSize: 11, fontWeight: 600, fill: '#94A3B8' }}
            />
            <YAxis
              axisLine={false} tickLine={false} width={52}
              tickFormatter={(v) => v >= 100000 ? `₹${(v / 100000).toFixed(1)}L` : v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`}
              tick={{ fontSize: 10, fill: '#94A3B8' }}
            />
            <Tooltip content={<RevenueTooltip />} />
            <Area
              type="monotone" dataKey="revenue"
              stroke="#22C55E" strokeWidth={2.5}
              fill="url(#revenueGrad)"
              dot={{ r: 4, fill: '#22C55E', stroke: '#fff', strokeWidth: 2 }}
              activeDot={{ r: 6, fill: '#22C55E', stroke: '#fff', strokeWidth: 2 }}
              animationBegin={0} animationDuration={700} animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default RevenueChartCard;
