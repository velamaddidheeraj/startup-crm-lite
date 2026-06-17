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
      bg: 'bg-blue-50 dark:bg-blue-950/40',
      text: 'text-primary',
      border: 'border-blue-100 dark:border-blue-900/40'
    },
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      text: 'text-success',
      border: 'border-emerald-100 dark:border-emerald-900/40'
    },
    warning: {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      text: 'text-warning',
      border: 'border-amber-100 dark:border-amber-900/40'
    },
    danger: {
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      text: 'text-danger',
      border: 'border-rose-100 dark:border-rose-900/40'
    }
  };

  // Get active colors for the icon wrapper (fallback to primary if unknown)
  const activeScheme = colorSchemes[color] || colorSchemes.primary;

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md flex flex-col justify-between">
      
      {/* Upper row: Title and themed icon container */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-wider">
            {title}
          </span>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            {value}
          </h3>
        </div>
        
        {/* Rounded icon wrapper styling using active color schemes */}
        <div className={`p-3 rounded-xl border ${activeScheme.bg} ${activeScheme.text} ${activeScheme.border}`}>
          {Icon && <Icon className="w-5.5 h-5.5" />}
        </div>
      </div>

      {/* Lower row: Percentage change badge vs last month */}
      <div className="flex items-center gap-2 mt-5 text-xs font-medium">
        
        {/* Dynamic percentage badge wrapper colored green for profit, red for decrease */}
        <span className={`inline-flex items-center font-bold px-2 py-0.5 rounded-md ${
          isPositive 
            ? 'bg-emerald-50 text-success dark:bg-emerald-950/20' 
            : 'bg-rose-50 text-danger dark:bg-rose-950/20'
        }`}>
          {isPositive ? (
            <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
          )}
          {change}
        </span>
        
        <span className="text-slate-400 dark:text-slate-500">
          vs last month
        </span>
      </div>

    </div>
  );
}
