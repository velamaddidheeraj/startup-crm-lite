// Import React library and Suspense hook
import React, { Suspense } from 'react';
// Import Outlet component from react-router-dom to render active child sub-routes
import { Outlet } from 'react-router-dom';
// Import Sidebar component
import Sidebar from './Sidebar';
// Import lucide-react icons for header widgets
import { Search, Bell, Menu, Sun, Moon } from 'lucide-react';

// Loader fallback spinner component used by Suspense during page transition loading times
const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
    {/* Rotating double border neon spinner */}
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 rounded-full border-4 border-slate-100 dark:border-slate-800"></div>
      <div className="absolute inset-0 rounded-full border-4 border-indigo-600 dark:border-indigo-400 border-t-transparent animate-spin"></div>
    </div>
    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 animate-pulse">
      Syncing Startup CRM...
    </span>
  </div>
);

// Layout structural wrapper definition
export default function Layout() {
  return (
    // Top-level page container (flex row for side-by-side sidebar and content viewport, minimum height 100vh)
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 flex flex-row">
      
      {/* 1. Permanent navigation sidebar component */}
      <Sidebar />
      
      {/* 2. Main content area wrapper (flex-1 fill, relative, flex-col stack) */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Bar containing search, actions and user widgets */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 px-8 flex items-center justify-between sticky top-0 z-40">
          
          {/* Left Header: Global quick search simulation */}
          <div className="relative w-64 max-w-xs hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search prospects..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-850 dark:text-slate-150 placeholder-slate-400 rounded-lg text-xs font-medium focus:outline-none focus:ring-1.5 focus:ring-indigo-500 focus:bg-white"
            />
          </div>
          
          {/* Header layout spacer on mobile viewport */}
          <div className="md:hidden">
            <button className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg transition-colors text-slate-500 dark:text-slate-400">
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Right Header Controls: Action buttons, system alerts counter, and user profile */}
          <div className="flex items-center gap-4.5">
            
            {/* Dark/Light mode theme switch toggle (visual representation) */}
            <button className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-all cursor-pointer">
              <Sun className="w-4 h-4 block dark:hidden" />
              <Moon className="w-4 h-4 hidden dark:block" />
            </button>

            {/* Notification bell button with active red indicators */}
            <button className="relative p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-all cursor-pointer">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-indigo-500"></span>
            </button>
            
            {/* Divider border */}
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>

            {/* Operator Avatar and status description */}
            <div className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center font-bold text-white text-xs shadow-md shadow-indigo-500/10">
                CR
              </div>
              <div className="flex flex-col text-left hidden sm:flex">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">C-Suite Reviewer</span>
                <span className="text-[10px] text-slate-400 font-semibold">CRM Supervisor</span>
              </div>
            </div>

          </div>

        </header>

        {/* Outer scrolling content body canvas (overflow-y-auto enables page scrolling independently of Sidebar) */}
        <main className="flex-1 overflow-y-auto px-8 py-8">
          <div className="max-w-7xl mx-auto">
            {/* Suspense handles lazy components loading, rendering PageLoader template dynamically */}
            <Suspense fallback={<PageLoader />}>
              {/* Outlet renders the components matched by the active route in routes/index.jsx */}
              <Outlet />
            </Suspense>
          </div>
        </main>

      </div>
    </div>
  );
}
