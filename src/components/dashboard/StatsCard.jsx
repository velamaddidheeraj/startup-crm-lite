import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

/**
 * StatsCard component displays a single dashboard metric with a title, value, icon,
 * and a indicator showing the percentage increase/decrease compared to the previous month.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {string} props.title - The title label of the statistic (e.g., "Total Leads")
 * @param {string|number} props.value - The main display value of the statistic (e.g., "1,248" or "$84,650")
 * @param {React.ComponentType} props.icon - The Lucide icon component to display
 * @param {string} props.change - The percentage change indicator string (e.g., "+12.5%" or "-4.2%")
 * @param {'primary'|'success'|'warning'|'danger'} props.color - The category color mapping for the icon wrapper
 * @returns {React.JSX.Element} The rendered statistics card
 */
export default function StatsCard({ title, value, icon: Icon, change, color }) {
  // Determine if the percentage change is positive (increase) or negative (decrease)
  const isPositive = change.startsWith('+');
  
  // Define dynamic color configuration maps for icon styling based on props.color
  const colorSchemes = {
    primary: {
      bg: 'bg-blue-955/40 light:bg-blue-50',
      text: 'text-indigo-400 light:text-primary',
      border: 'border-blue-900/40 light:border-blue-100'
    },
    success: {
      bg: 'bg-emerald-955/40 light:bg-emerald-50',
      text: 'text-success',
      border: 'border-emerald-900/40 light:border-emerald-100'
    },
    warning: {
      bg: 'bg-amber-955/40 light:bg-amber-50',
      text: 'text-warning',
      border: 'border-amber-900/40 light:border-amber-100'
    },
    danger: {
      bg: 'bg-rose-955/40 light:bg-rose-50',
      text: 'text-danger',
      border: 'border-rose-900/40 light:border-rose-100'
    }
  };

  // Get active colors for the icon wrapper (fallback to primary if unknown)
  const activeScheme = colorSchemes[color] || colorSchemes.primary;

  return (
    <div className="bg-slate-900 light:bg-white p-6 rounded-2xl border border-slate-800 light:border-slate-200 shadow-sm transition-colors duration-200 transform hover:-translate-y-1 hover:shadow-md flex flex-col justify-between">
      
      {/* Upper row: Title and themed icon container */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-400 light:text-slate-500 uppercase tracking-wider transition-colors duration-200">
            {title}
          </span>
          <h3 className="text-3xl font-extrabold text-white light:text-slate-900 tracking-tight mt-1 transition-colors duration-200">
            {value}
          </h3>
        </div>
        
        {/* Rounded icon wrapper styling using active color schemes */}
        <div className={`p-3 rounded-xl border transition-colors duration-200 ${activeScheme.bg} ${activeScheme.text} ${activeScheme.border}`}>
          {Icon && <Icon className="w-6 h-6" />}
        </div>
      </div>

      {/* Lower row: Percentage change badge vs last month */}
      <div className="flex items-center gap-2 mt-5 text-xs font-medium">
        
        {/* Dynamic percentage badge wrapper colored green for profit, red for decrease */}
        <span className={`inline-flex items-center font-bold px-2 py-0.5 rounded-md transition-colors duration-200 ${
          isPositive 
            ? 'bg-emerald-950/20 text-success light:bg-emerald-50' 
            : 'bg-rose-950/20 text-danger light:bg-rose-50'
        }`}>
          {isPositive ? (
            <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
          )}
          {change}
        </span>
        
        <span className="text-slate-450 light:text-slate-400 transition-colors duration-200">
          vs last month
        </span>
      </div>

    </div>
  );
}
