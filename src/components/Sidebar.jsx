// Import React library
import React from 'react';
// Import NavLink from react-router-dom to handle internal links with active routing state tracking
import { NavLink } from 'react-router-dom';
// Import icons from lucide-react for the navigation items
import { LayoutDashboard, Users, BarChart3, Shield, Settings, HelpCircle, Activity } from 'lucide-react';

// Sidebar component definition
export default function Sidebar() {
  
  // Navigation items array storing display label, route path, and matching icon component
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Lead Management', path: '/leads', icon: Users },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  // Helper method that returns styling classes based on NavLink's active state
  const getLinkClass = (isActive) => {
    // Shared base styles for links (transition speed, padding, flex spacing, roundness, text height)
    const baseClass = "flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group relative";
    
    if (isActive) {
      // Styles applied when link matches the current browser path (indigo gradient highlight text, subtle active background)
      return `${baseClass} bg-indigo-50/80 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 shadow-sm border-l-4 border-indigo-500 rounded-l-none`;
    }
    
    // Default inactive links styles (faded color, hover backgrounds, hover transitions)
    return `${baseClass} text-slate-550 dark:text-slate-450 hover:text-slate-950 dark:hover:text-slate-250 hover:bg-slate-100/60 dark:hover:bg-slate-800/40 border-l-4 border-transparent`;
  };

  return (
    // Persistent sidebar wrapper on desktop (width w-64, bordered, full height, sleek background gradient)
    <aside className="w-64 border-r border-slate-200 dark:border-slate-850 h-screen bg-white dark:bg-slate-950 flex flex-col justify-between sticky top-0 shrink-0">
      
      {/* Top Section: Logo branding and navigation items list */}
      <div className="flex flex-col gap-8 py-6 px-4">
        
        {/* Brand identity header with gradient logo element */}
        <div className="flex items-center gap-2.5 px-2">
          {/* Logo badge with neon indigo bg and glowing active indicator */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Activity className="w-5.5 h-5.5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-slate-900 dark:text-white tracking-tight leading-none text-base">Startup CRM</span>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider mt-1">Lite Edition</span>
          </div>
        </div>

        {/* Navigation items dynamic menu list */}
        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              // In react-router-dom v6, NavLink className can take a function that receives { isActive } object
              className={({ isActive }) => getLinkClass(isActive)}
            >
              {/* Render dynamic icon component */}
              <item.icon className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
              
              {/* Decorative hover highlight dots */}
              <span className="absolute right-3.5 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"></span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Section: User profile settings links and system status badge */}
      <div className="py-6 px-4 border-t border-slate-100 dark:border-slate-900 flex flex-col gap-4">
        
        {/* Secondary options links */}
        <div className="flex flex-col gap-1">
          <a href="#settings" className="flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
            <Settings className="w-4.5 h-4.5" />
            System Settings
          </a>
          <a href="#help" className="flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
            <HelpCircle className="w-4.5 h-4.5" />
            Support Center
          </a>
        </div>
        
        {/* Glassmorphic user system/access license badge */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-3.5 flex items-center gap-3">
          {/* Mock Administrator profile badge */}
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-200 text-sm">
              AD
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-50 dark:border-slate-900"></div>
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">Admin Operator</span>
            <span className="text-[10px] text-slate-400 font-semibold truncate">admin@startup.io</span>
          </div>
        </div>

      </div>

    </aside>
  );
}
