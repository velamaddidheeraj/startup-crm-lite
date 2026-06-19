import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3 } from 'lucide-react';

export default function BottomNav() {
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Leads', path: '/leads', icon: Users },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-950 light:bg-white border-t border-slate-800 light:border-slate-200 flex items-center justify-around px-2 py-1 pb-safe transition-colors duration-200">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => `
            flex flex-col items-center justify-center min-h-[56px] min-w-[64px] px-2 py-1 rounded-xl transition-colors duration-200
            ${isActive 
              ? 'text-indigo-400 light:text-indigo-600' 
              : 'text-slate-500 hover:text-slate-300 light:hover:text-slate-800'
            }
          `}
        >
          <item.icon className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-semibold">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
