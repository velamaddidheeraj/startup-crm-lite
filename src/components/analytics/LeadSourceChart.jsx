import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { Globe } from 'lucide-react';
import { SOURCE_COLORS } from '../../constants/analyticsColors';

function SourceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-slate-900 border border-slate-800 light:bg-white light:border-slate-200 px-3.5 py-2.5 rounded-xl shadow-2xl text-xs transition-colors duration-200">
      <p className="font-bold text-slate-400 light:text-slate-500 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
        <span className="font-semibold text-slate-100 light:text-slate-900">{d.count}</span>
        <span className="text-slate-400 light:text-slate-500">leads ({d.percentage}%)</span>
      </div>
    </div>
  );
}

/**
 * Horizontal bar chart — leads grouped by acquisition source, sorted desc.
 * @param {{ data: Array }} props
 */
const LeadSourceChart = React.memo(function LeadSourceChart({ data }) {
  if (!Array.isArray(data) || !data.length) return null;

  const chartData = data.map((d) => ({
    ...d,
    label: d.source,
    color: SOURCE_COLORS[d.source] || '#94A3B8',
  }));

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-indigo-950/40 light:bg-indigo-50 transition-colors duration-200">
            <Globe className="w-3.5 h-3.5 text-indigo-400 light:text-indigo-600" />
          </span>
          Lead Sources
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-0.5 ml-0.5 transition-colors duration-200">
          Leads by acquisition channel
        </p>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
            barCategoryGap="28%"
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(148,163,184,0.1)" />
            <XAxis
              type="number" axisLine={false} tickLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
              allowDecimals={false}
            />
            <YAxis
              type="category" dataKey="label"
              axisLine={false} tickLine={false} width={88}
              tick={{ fontSize: 11, fontWeight: 600, fill: '#94A3B8' }}
            />
            <Tooltip content={<SourceTooltip />} cursor={{ fill: 'rgba(99,102,241,0.05)', radius: 4 }} />
            <Bar dataKey="count" radius={[0, 6, 6, 0]}
              animationBegin={0} animationDuration={700} animationEasing="ease-out">
              {chartData.map((d) => (
                <Cell key={d.source} fill={d.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default LeadSourceChart;
