import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { BarChart2 } from 'lucide-react';

function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-800 light:bg-white light:border-slate-200 text-slate-100 light:text-slate-850 px-3.5 py-2.5 rounded-xl shadow-2xl text-xs transition-colors duration-200">
      <p className="font-bold text-slate-400 light:text-slate-500 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 flex-shrink-0" />
        <span className="font-semibold text-slate-100 light:text-slate-900">{payload[0].value}</span>
        <span className="text-slate-400 light:text-slate-500">leads</span>
      </div>
    </div>
  );
}

/**
 * Monthly lead volume bar chart (last 6 months).
 * @param {{ data: Array }} props
 */
const BarChartCard = React.memo(function BarChartCard({ data }) {
  if (!Array.isArray(data) || !data.length) return null;

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-blue-955/40 light:bg-blue-50 transition-colors duration-200">
            <BarChart2 className="w-3.5 h-3.5 text-blue-400 light:text-blue-600" />
          </span>
          Monthly Lead Volume
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-0.5 ml-0.5 transition-colors duration-200">New leads created over the last 6 months</p>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barCategoryGap="38%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.1)" />
            <XAxis
              dataKey="label" axisLine={false} tickLine={false}
              tick={{ fontSize: 11, fontWeight: 600, fill: '#94A3B8' }}
            />
            <YAxis
              axisLine={false} tickLine={false} allowDecimals={false} width={26}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
            />
            <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(37,99,235,0.05)', radius: 6 }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}
              animationBegin={0} animationDuration={700} animationEasing="ease-out">
              {data.map((d) => (
                <Cell
                  key={d.label}
                  fill={d.count > 0 ? '#2563EB' : 'rgba(37,99,235,0.15)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default BarChartCard;
