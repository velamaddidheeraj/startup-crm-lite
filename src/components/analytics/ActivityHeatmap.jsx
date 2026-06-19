import React, { useMemo } from 'react';
import { Activity } from 'lucide-react';
import { HEATMAP_SCALE } from '../../constants/analyticsColors';

const DAY_LABELS  = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_ABBR  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/**
 * Returns a yyyy-mm-dd string for a Date object.
 */
function toDateStr(d) {
  return d.toISOString().slice(0, 10);
}

/**
 * GitHub-style contribution heatmap for lead creation activity.
 *
 * @param {{ data: Array<{ date: Date, count: number, level: number }> }} props
 */
const ActivityHeatmap = React.memo(function ActivityHeatmap({ data }) {
  if (!Array.isArray(data) || !data.length) return null;

  // Group flat array into columns of 7 (one column = one week, Sun→Sat)
  const weeks = useMemo(() => {
    const cols = [];
    for (let i = 0; i < data.length; i += 7) {
      cols.push(data.slice(i, i + 7));
    }
    return cols;
  }, [data]);

  // Build month label positions
  const monthLabels = useMemo(() => {
    const labels = [];
    let lastMonth = -1;
    weeks.forEach((week, wi) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const m = firstDay.date instanceof Date
        ? firstDay.date.getMonth()
        : new Date(firstDay.dateStr).getMonth();
      if (m !== lastMonth) {
        labels.push({ weekIndex: wi, label: MONTH_ABBR[m] });
        lastMonth = m;
      }
    });
    return labels;
  }, [weeks]);

  const today = toDateStr(new Date());

  return (
    <div className="bg-slate-900 light:bg-white rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm p-6 transition-colors duration-200">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-sm font-bold text-white light:text-slate-900 flex items-center gap-2 transition-colors duration-200">
          <span className="p-1.5 rounded-lg bg-blue-950/40 light:bg-blue-50 transition-colors duration-200">
            <Activity className="w-3.5 h-3.5 text-blue-400 light:text-blue-600" />
          </span>
          Activity Heatmap
        </h2>
        <p className="text-[11px] text-slate-400 light:text-slate-500 mt-0.5 ml-0.5 transition-colors duration-200">
          Lead creation activity over the past 13 weeks
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[560px]">
          {/* Month labels row */}
          <div className="flex mb-1 pl-8">
            {weeks.map((_, wi) => {
              const found = monthLabels.find((ml) => ml.weekIndex === wi);
              return (
                <div key={wi} className="flex-1 text-center">
                  {found ? (
                    <span className="text-[9px] font-bold text-slate-400 light:text-slate-500 uppercase tracking-wider transition-colors duration-200">
                      {found.label}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Day-of-week labels + grid */}
          <div className="flex gap-0">
            {/* Y-axis: day labels */}
            <div className="flex flex-col justify-between pr-2 w-8 shrink-0" style={{ gap: 2 }}>
              {DAY_LABELS.map((d, i) => (
                <span
                  key={d}
                  className="text-[9px] font-semibold text-slate-500 light:text-slate-400 text-right leading-none transition-colors duration-200"
                  style={{ height: 12, lineHeight: '12px', visibility: i % 2 === 0 ? 'visible' : 'hidden' }}
                >
                  {d}
                </span>
              ))}
            </div>

            {/* Heatmap grid */}
            <div className="flex flex-1 gap-[3px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px] flex-1">
                  {week.map((cell, di) => {
                    const isToday = cell.dateStr === today;
                    const color = HEATMAP_SCALE[Math.min(cell.level, HEATMAP_SCALE.length - 1)];
                    return (
                      <div
                        key={di}
                        className={`relative group rounded-sm cursor-default transition-transform duration-100 hover:scale-125 ${isToday ? 'ring-1 ring-indigo-400' : ''}`}
                        style={{
                          backgroundColor: cell.count > 0 ? color : 'rgba(148,163,184,0.12)',
                          aspectRatio: '1',
                          minWidth: 10,
                          minHeight: 10,
                        }}
                        title={`${cell.dateStr}: ${cell.count} lead${cell.count !== 1 ? 's' : ''}`}
                      >
                        {/* Tooltip */}
                        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block z-20">
                          <div className="bg-slate-800 light:bg-slate-900 text-white text-[10px] font-semibold px-2 py-1 rounded-lg shadow-xl whitespace-nowrap">
                            {cell.dateStr}
                            <span className="text-slate-300 ml-1">
                              · {cell.count} lead{cell.count !== 1 ? 's' : ''}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-1.5 mt-3">
            <span className="text-[10px] text-slate-500 light:text-slate-400 transition-colors duration-200">Less</span>
            {HEATMAP_SCALE.map((color, i) => (
              <div
                key={i}
                className="rounded-sm"
                style={{
                  backgroundColor: i === 0 ? 'rgba(148,163,184,0.12)' : color,
                  width: 11, height: 11,
                }}
              />
            ))}
            <span className="text-[10px] text-slate-500 light:text-slate-400 transition-colors duration-200">More</span>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ActivityHeatmap;
