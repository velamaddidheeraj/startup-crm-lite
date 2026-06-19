// Import React library
import React from 'react';
// Import NavLink from react-router-dom to handle internal links with active routing state tracking
import { NavLink } from 'react-router-dom';
// Import icons from lucide-react for the navigation items
import { LayoutDashboard, Users, BarChart3, Settings, HelpCircle, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

// Sidebar component definition
export default function Sidebar() {
  
  // Navigation items array storing display label, route path, and matching icon component
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Lead Management', shortLabel: 'Leads', path: '/leads', icon: Users },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  // Helper method that returns styling classes based on NavLink's active state
  const getLinkClass = (isActive) => {
    // Shared base styles for links (transition speed, padding, flex spacing, roundness, text height)
    const baseClass = "flex items-center lg:gap-3.5 flex-col lg:flex-row lg:px-4 py-3 lg:rounded-xl text-xs lg:text-sm font-semibold transition-all duration-200 group relative justify-center lg:justify-start rounded-xl lg:rounded-l-none mx-2 lg:mx-0";
    
    if (isActive) {
      // Styles applied when link matches the current browser path (indigo gradient highlight text, subtle active background)
      return `${baseClass} bg-indigo-950/40 text-indigo-400 light:bg-indigo-50/80 light:text-indigo-600 shadow-sm border-l-0 lg:border-l-4 border-indigo-500`;
    }
    
    // Default inactive links styles (faded color, hover backgrounds, hover transitions)
    return `${baseClass} text-slate-400 light:text-slate-500 hover:text-slate-200 light:hover:text-slate-800 hover:bg-slate-800/40 light:hover:bg-slate-100/60 border-l-0 lg:border-l-4 border-transparent`;
  };

  return (
    // Persistent sidebar wrapper on desktop (width w-64, bordered, full height, sleek background gradient)
    // Hidden on mobile (hidden md:flex), narrow on tablet (w-24), wide on desktop (lg:w-64)
    <aside className="hidden md:flex w-20 lg:w-64 border-r border-slate-800 light:border-slate-200 h-screen bg-slate-950 light:bg-white flex-col justify-between sticky top-0 shrink-0 transition-all duration-300">
      
      {/* Top Section: Logo branding and navigation items list */}
      <div className="flex flex-col gap-8 py-6 px-0 lg:px-4">
        
        {/* Brand identity header with gradient logo element */}
        <div className="flex items-center justify-center lg:justify-start lg:gap-2.5 px-2">
          {/* Logo badge with neon indigo bg and glowing active indicator */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex shrink-0 items-center justify-center shadow-lg shadow-indigo-500/30">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div className="flex-col hidden lg:flex overflow-hidden">
            <span className="font-extrabold text-white light:text-slate-900 tracking-tight leading-none text-base transition-colors duration-200 truncate">Startup CRM</span>
            <span className="text-[10px] text-indigo-400 light:text-indigo-600 font-bold uppercase tracking-wider mt-1 transition-colors duration-200">Lite Edition</span>
          </div>
        </div>

        {/* Navigation items dynamic menu list */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => getLinkClass(isActive)}
            >
              {/* Render dynamic icon component */}
              <item.icon className="w-6 h-6 lg:w-5 lg:h-5 shrink-0 mb-1 lg:mb-0" />
              <span className="hidden lg:block truncate">{item.label}</span>
              <span className="block lg:hidden text-[10px] truncate">{item.shortLabel || item.label}</span>
              
              {/* Decorative hover highlight dots */}
              <span className="hidden lg:block absolute right-3.5 w-1.5 h-1.5 rounded-full bg-indigo-400 light:bg-indigo-500 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"></span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Section: User profile settings links and system status badge */}
      <div className="py-6 px-2 lg:px-4 border-t border-slate-900 light:border-slate-100 flex flex-col gap-4 transition-colors duration-200">
        
        {/* Secondary options links */}
        <div className="flex flex-col gap-2">
          <button onClick={() => toast('System Settings module is coming soon!', { icon: '⚙️' })} title="System Settings" className="flex w-full items-center justify-center lg:justify-start lg:gap-3.5 px-2 lg:px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 light:hover:text-slate-800 hover:bg-slate-900 light:hover:bg-slate-50 transition-colors duration-200 cursor-pointer">
            <Settings className="w-6 h-6 lg:w-5 lg:h-5 shrink-0" />
            <span className="hidden lg:block">System Settings</span>
          </button>
          <button onClick={() => toast('Support Center is coming soon!', { icon: '🆘' })} title="Support Center" className="flex w-full items-center justify-center lg:justify-start lg:gap-3.5 px-2 lg:px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 light:hover:text-slate-800 hover:bg-slate-900 light:hover:bg-slate-50 transition-colors duration-200 cursor-pointer">
            <HelpCircle className="w-6 h-6 lg:w-5 lg:h-5 shrink-0" />
            <span className="hidden lg:block">Support Center</span>
          </button>
        </div>
        
        {/* Glassmorphic user system/access license badge */}
        <div className="bg-slate-900 light:bg-slate-50 border border-slate-800/80 light:border-slate-200/50 rounded-2xl p-2 lg:p-3.5 flex items-center justify-center lg:justify-start gap-3 transition-colors duration-200">
          {/* Mock Administrator profile badge */}
          <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-full bg-slate-800 light:bg-slate-200 flex items-center justify-center font-bold text-slate-200 light:text-slate-700 text-sm transition-colors duration-200">
              AD
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900 light:border-slate-50 transition-colors duration-200"></div>
          </div>
          <div className="flex-col overflow-hidden hidden lg:flex">
            <span className="text-xs font-bold text-slate-200 light:text-slate-800 truncate transition-colors duration-200">Admin Operator</span>
            <span className="text-[10px] text-slate-400 light:text-slate-500 font-semibold truncate transition-colors duration-200">admin@startup.io</span>
          </div>
        </div>

      </div>

    </aside>
  );
}
