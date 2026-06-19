import React from 'react';
import { Zap, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

/**
 * Sales Velocity widget — displays the computed revenue velocity per day
 * and compares it to the previous period.
 *
 * @param {{ velocity: Object, prevVelocity: Object }} props
 */
const SalesVelocityCard = React.memo(function SalesVelocityCard({ velocity, prevVelocity }) {
  const curr = velocity?.velocityPerDay ?? 0;
  const prev = prevVelocity?.velocityPerDay ?? 0;

  const delta = prev > 0 ? ((curr - prev) / prev) * 100 : curr > 0 ? 100 : 0;
  const isUp   = delta > 1;
  const isDown = delta < -1;

  const TrendIcon = isUp ? TrendingUp : isDown ? TrendingDown : Minus;
  const trendColor = isUp
    ? 'text-emerald-400 light:text-emerald-600'
    : isDown
    ? 'text-rose-400 light:text-rose-600'
    : 'text-slate-400 light:text-slate-500';

  const trendBg = isUp
    ? 'bg-emerald-950/30 light:bg-emerald-50'
    : isDown
    ? 'bg-rose-950/30 light:bg-rose-50'
    : 'bg-slate-800/40 light:bg-slate-100';

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col gap-4 transition-colors duration-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-amber-950/40 light:bg-amber-50 transition-colors duration-200">
            <Zap className="w-3.5 h-3.5 text-amber-400 light:text-amber-600" />
          </span>
          Sales Velocity
        </h2>
        {delta !== 0 && (
          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-lg ${trendBg} ${trendColor} transition-colors duration-200`}>
            <TrendIcon className="w-3 h-3" />
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>

      {/* Main value */}
      <div>
        <p className="text-3xl font-extrabold text-white light:text-slate-900 tracking-tight transition-colors duration-200">
          {formatINR(curr)}
          <span className="text-base font-semibold text-slate-400 light:text-slate-500 ml-1">/day</span>
        </p>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-1.5 leading-relaxed transition-colors duration-200">
          Revenue generated per day based on pipeline activity
        </p>
      </div>

      {/* Formula breakdown */}
      <div className="pt-2 border-t border-slate-800 light:border-slate-100 transition-colors duration-200">
        <p className="text-[10px] font-bold text-slate-500 light:text-slate-400 uppercase tracking-wider mb-2 transition-colors duration-200">
          Formula
        </p>
        <p className="text-[11px] text-slate-400 light:text-slate-500 leading-loose font-mono transition-colors duration-200">
          (Opportunities × Win Rate × Avg Deal)
          <br />÷ Sales Cycle Length
        </p>
      </div>

      {/* vs prev period */}
      {prev > 0 && (
        <div className="flex items-center justify-between text-[11px] pt-1">
          <span className="text-slate-500 light:text-slate-400 transition-colors duration-200">vs. previous period</span>
          <span className="font-semibold text-slate-300 light:text-slate-700 transition-colors duration-200">
            {formatINR(prev)}/day
          </span>
        </div>
      )}
    </div>
  );
});

export default SalesVelocityCard;
