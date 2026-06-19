import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

function LineTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const { rate, won, total } = payload[0].payload;
  return (
    <div className="bg-slate-900 border border-slate-800 light:bg-white light:border-slate-200 text-slate-100 light:text-slate-850 px-3.5 py-2.5 rounded-xl shadow-2xl text-xs transition-colors duration-200">
      <p className="font-bold text-slate-400 light:text-slate-500 mb-1.5">{label}</p>
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
        <span className="font-semibold text-slate-100 light:text-slate-900">{rate}%</span>
        <span className="text-slate-400 light:text-slate-500">conversion</span>
      </div>
      {total > 0 && (
        <p className="text-slate-400 light:text-slate-500 pl-4">{won} won / {total} total</p>
      )}
    </div>
  );
}

function CustomDot({ cx, cy, payload }) {
  if (!payload?.total) return null;
  return <circle cx={cx} cy={cy} r={4.5} fill="#22C55E" stroke="#fff" strokeWidth={2} />;
}

/**
 * Monthly Won-conversion rate line chart.
 * @param {{ data: Array }} props
 */
const LineChartCard = React.memo(function LineChartCard({ data }) {
  if (!Array.isArray(data) || !data.length) return null;

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-emerald-955/40 light:bg-emerald-50 transition-colors duration-200">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-600" />
          </span>
          Conversion Rate Trend
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-555 mt-0.5 ml-0.5 transition-colors duration-200">Won leads as % of total per month</p>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 8, left: -22, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.1)" />
            <XAxis
              dataKey="label" axisLine={false} tickLine={false}
              tick={{ fontSize: 11, fontWeight: 600, fill: '#94A3B8' }}
            />
            <YAxis
              axisLine={false} tickLine={false} domain={[0, 100]}
              tickFormatter={(v) => `${v}%`} width={36}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
            />
            <Tooltip content={<LineTooltip />} />
            <ReferenceLine y={50} stroke="rgba(148,163,184,0.2)" strokeDasharray="4 4" />
            <Line
              type="monotone" dataKey="rate" stroke="#22C55E" strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{ r: 6, fill: '#22C55E', stroke: '#fff', strokeWidth: 2 }}
              animationBegin={0} animationDuration={700} animationEasing="ease-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default LineChartCard;
