import React, { useState, useCallback } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector,
} from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';

/* ── Custom active shape (expands on hover) ─────────────────────────── */
function ActiveSlice(props) {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill, payload, percent,
  } = props;
  return (
    <g>
      <Sector
        cx={cx} cy={cy}
        innerRadius={innerRadius - 4}
        outerRadius={outerRadius + 8}
        startAngle={startAngle} endAngle={endAngle}
        fill={fill}
        opacity={0.95}
      />
      <Sector
        cx={cx} cy={cy}
        innerRadius={outerRadius + 10}
        outerRadius={outerRadius + 13}
        startAngle={startAngle} endAngle={endAngle}
        fill={fill}
        opacity={0.4}
      />
    </g>
  );
}

/* ── Custom tooltip ──────────────────────────────────────────────────── */
function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, percentage, color } = payload[0].payload;
  return (
    <div className="bg-slate-900 border border-slate-800 light:bg-white light:border-slate-200 text-slate-100 light:text-slate-850 px-3.5 py-2.5 rounded-xl shadow-2xl text-xs min-w-[120px] transition-colors duration-200">
      <div className="flex items-center gap-2 mb-1.5">
        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
        <span className="font-bold">{name}</span>
      </div>
      <p className="text-slate-400 light:text-slate-500 pl-4">
        <span className="font-semibold text-slate-100 light:text-slate-900">{value}</span> leads
      </p>
      <p className="text-slate-400 light:text-slate-500 pl-4">{percentage}%</p>
    </div>
  );
}

/* ── Custom center label ─────────────────────────────────────────────── */
function CenterLabel({ cx, cy, total }) {
  return (
    <g>
      <text x={cx} y={cy - 8} textAnchor="middle" className="fill-white light:fill-slate-900 transition-colors duration-200"
            style={{ fontSize: 26, fontWeight: 800, fontFamily: 'inherit' }}>
        {total}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle"
            style={{ fontSize: 11, fontWeight: 600, fill: '#94A3B8', fontFamily: 'inherit' }}>
        Total Leads
      </text>
    </g>
  );
}

/* ── Legend ──────────────────────────────────────────────────────────── */
function PieLegend({ data }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-2 mt-4">
      {data.map((d) => (
        <li key={d.name} className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
          <span className="text-xs text-slate-400 light:text-slate-600 truncate transition-colors duration-200">{d.shortName}</span>
          <span className="ml-auto text-xs font-bold text-slate-200 light:text-slate-800 flex-shrink-0 tabular-nums transition-colors duration-200">
            {d.value}
            <span className="text-slate-500 light:text-slate-400 font-normal ml-1 transition-colors duration-200">({d.percentage}%)</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Donut chart card — lead status distribution.
 * @param {{ data: Array }} props
 */
const PieChartCard = React.memo(function PieChartCard({ data }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const onEnter = useCallback((_, i) => setActiveIndex(i), []);
  const onLeave = useCallback(() => setActiveIndex(null), []);

  if (!Array.isArray(data) || !data.length) return null;

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-violet-955/40 light:bg-violet-50 transition-colors duration-200">
            <PieIcon className="w-3.5 h-3.5 text-violet-400 light:text-violet-600" />
          </span>
          Status Distribution
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-555 mt-0.5 ml-0.5 transition-colors duration-200">Lead counts across pipeline stages</p>
      </div>

      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius="48%" outerRadius="72%"
              paddingAngle={3}
              dataKey="value"
              activeIndex={activeIndex}
              activeShape={<ActiveSlice />}
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
              animationBegin={0} animationDuration={700} animationEasing="ease-out"
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} stroke="transparent" />
              ))}
            </Pie>
            <CenterLabel cx="50%" cy="50%" total={total} />
            <Tooltip content={<PieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <PieLegend data={data} />
    </div>
  );
});

export default PieChartCard;
