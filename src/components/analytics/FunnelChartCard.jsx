import React from 'react';
import { Filter } from 'lucide-react';
import {
  FunnelChart,
  Funnel,
  Tooltip,
  LabelList,
  ResponsiveContainer,
  Cell
} from 'recharts';

function FunnelTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  
  return (
    <div className="bg-slate-900 border border-slate-800 light:bg-white light:border-slate-200 px-3.5 py-2.5 rounded-xl shadow-2xl text-xs transition-colors duration-200">
      <p className="font-bold text-slate-400 light:text-slate-500 mb-1">{data.name}</p>
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: data.fill }} />
        <span className="font-semibold text-slate-100 light:text-slate-900">{data.value} Leads</span>
      </div>
      <div className="pl-4 space-y-0.5 mt-1">
        <p className="text-slate-400 light:text-slate-500">
          Conversion: <span className="font-semibold text-emerald-400">{data.conversionRate}%</span>
        </p>
        {data.dropOff > 0 && (
          <p className="text-slate-400 light:text-slate-500">
            Drop-off: <span className="font-semibold text-rose-400">{data.dropOff}%</span>
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Funnel chart built with Recharts FunnelChart for a true centered funnel structure.
 *
 * @param {{ data: Array }} props
 */
const FunnelChartCard = React.memo(function FunnelChartCard({ data }) {
  if (!Array.isArray(data) || !data.length) return null;

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col transition-colors duration-200">
      <div className="mb-2">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-amber-950/40 light:bg-amber-50 transition-colors duration-200">
            <Filter className="w-3.5 h-3.5 text-amber-400 light:text-amber-600" />
          </span>
          Sales Funnel
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-0.5 ml-0.5 transition-colors duration-200">
          Stage-by-stage pipeline conversion
        </p>
      </div>

      <div className="flex-1 w-full min-h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <FunnelChart>
            <Tooltip content={<FunnelTooltip />} />
            <Funnel
              dataKey="value"
              data={data}
              isAnimationActive
            >
              <LabelList position="right" fill="#94A3B8" stroke="none" dataKey="name" fontSize={12} />
              <LabelList position="center" fill="#ffffff" stroke="none" dataKey="value" fontSize={12} fontWeight={700} />
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>

      {/* Summary footer */}
      <div className="mt-2 pt-4 border-t border-slate-800 light:border-slate-100 flex items-center justify-between text-xs text-slate-400 light:text-slate-500 transition-colors duration-200">
        <span>Overall conversion</span>
        <span className="font-bold text-emerald-400 light:text-emerald-600 text-sm transition-colors duration-200">
          {data[data.length - 1]?.conversionRate ?? 0}%
        </span>
      </div>
    </div>
  );
});

export default FunnelChartCard;
