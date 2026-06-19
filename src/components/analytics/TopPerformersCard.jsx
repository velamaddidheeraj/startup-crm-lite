import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

/**
 * Top Performers card - ranks sales reps by won revenue.
 * @param {{ data: Array }} props
 */
const TopPerformersCard = React.memo(function TopPerformersCard({ data }) {
  if (!Array.isArray(data) || !data.length) return null;

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 flex flex-col transition-colors duration-200">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-yellow-950/40 light:bg-yellow-50 transition-colors duration-200">
            <Trophy className="w-3.5 h-3.5 text-yellow-400 light:text-yellow-600" />
          </span>
          Top Performers
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-0.5 ml-0.5 transition-colors duration-200">
          Sales reps ranked by won revenue
        </p>
      </div>

      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2">
        {data.map((rep, index) => {
          let Icon = Award;
          let iconColor = 'text-slate-400 light:text-slate-500';
          let iconBg = 'bg-slate-800 light:bg-slate-100';

          if (index === 0) {
            Icon = Trophy;
            iconColor = 'text-yellow-400 light:text-yellow-500';
            iconBg = 'bg-yellow-500/10 light:bg-yellow-50';
          } else if (index === 1) {
            Icon = Medal;
            iconColor = 'text-slate-300 light:text-slate-400';
            iconBg = 'bg-slate-300/10 light:bg-slate-50';
          } else if (index === 2) {
            Icon = Medal;
            iconColor = 'text-amber-600 light:text-amber-700';
            iconBg = 'bg-amber-600/10 light:bg-amber-50';
          }

          return (
            <div key={rep.owner} className="flex items-center justify-between p-3 rounded-xl border border-slate-800/50 light:border-slate-100 bg-slate-900/50 light:bg-slate-50/50 transition-colors duration-200">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${iconBg} transition-colors duration-200`}>
                  <Icon className={`w-4 h-4 ${iconColor} transition-colors duration-200`} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-200 light:text-slate-800 transition-colors duration-200">
                    {rep.owner}
                  </p>
                  <p className="text-[10px] text-slate-500 light:text-slate-400 mt-0.5 transition-colors duration-200">
                    {rep.wonCount} deal{rep.wonCount !== 1 ? 's' : ''} ({rep.convRate}% win rate)
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-extrabold text-emerald-400 light:text-emerald-600 transition-colors duration-200">
                  {formatINR(rep.wonRevenue)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default TopPerformersCard;
