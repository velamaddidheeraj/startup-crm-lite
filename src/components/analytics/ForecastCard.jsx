import React from 'react';
import { Sparkles, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

/**
 * Revenue Forecast card — shows projected next-month revenue with
 * confidence score and trend direction.
 *
 * @param {{ forecast: Object }} props
 */
const ForecastCard = React.memo(function ForecastCard({ forecast }) {
  const { forecastRevenue = 0, confidence = 0, trend = 'flat' } = forecast ?? {};

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendLabel = trend === 'up' ? 'Upward' : trend === 'down' ? 'Downward' : 'Stable';

  const trendColor =
    trend === 'up'   ? 'text-emerald-400 light:text-emerald-600' :
    trend === 'down' ? 'text-rose-400 light:text-rose-600' :
                       'text-slate-400 light:text-slate-500';

  const trendBg =
    trend === 'up'   ? 'bg-emerald-950/30 light:bg-emerald-50' :
    trend === 'down' ? 'bg-rose-950/30 light:bg-rose-50' :
                       'bg-slate-800/40 light:bg-slate-100';

  const confidenceColor =
    confidence >= 75 ? 'bg-emerald-500' :
    confidence >= 50 ? 'bg-amber-500' :
                       'bg-rose-500';

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col gap-4 transition-colors duration-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-violet-950/40 light:bg-violet-50 transition-colors duration-200">
            <Sparkles className="w-3.5 h-3.5 text-violet-400 light:text-violet-600" />
          </span>
          Revenue Forecast
        </h2>
        <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-lg ${trendBg} ${trendColor} transition-colors duration-200`}>
          <TrendIcon className="w-3 h-3" />
          {trendLabel}
        </span>
      </div>

      {/* Forecast value */}
      <div>
        <p className="text-[11px] font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider mb-1 transition-colors duration-200">
          Predicted Next Month
        </p>
        <p className="text-3xl font-extrabold text-white light:text-slate-900 tracking-tight transition-colors duration-200">
          {formatINR(forecastRevenue)}
        </p>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-1 transition-colors duration-200">
          Based on 6-month rolling average
        </p>
      </div>

      {/* Confidence score */}
      <div className="pt-2 border-t border-slate-800 light:border-slate-100 space-y-2 transition-colors duration-200">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider transition-colors duration-200">
            Confidence Score
          </span>
          <span className="font-extrabold text-white light:text-slate-900 transition-colors duration-200">
            {confidence}%
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-1.5 rounded-full bg-slate-800 light:bg-slate-100 overflow-hidden transition-colors duration-200">
          <div
            className={`h-full rounded-full transition-all duration-700 ${confidenceColor}`}
            style={{ width: `${confidence}%` }}
          />
        </div>
        <p className="text-[10px] text-slate-500 light:text-slate-400 transition-colors duration-200">
          {confidence >= 75
            ? 'High confidence — strong data coverage'
            : confidence >= 50
            ? 'Moderate confidence — add more data for accuracy'
            : 'Low confidence — forecast improves with more leads'}
        </p>
      </div>
    </div>
  );
});

export default ForecastCard;
