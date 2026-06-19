// Import React library and Suspense hook
import React, { Suspense, useState } from 'react';
// Import Outlet component from react-router-dom to render active child sub-routes
import { Outlet } from 'react-router-dom';
// Import Sidebar component
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import LightModeToggle from './common/lightModeToggle';
import { Search, Bell, Menu, X, Settings, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';

// Loader fallback spinner component used by Suspense during page transition loading times
const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
    {/* Rotating double border neon spinner */}
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 rounded-full border-4 border-slate-800 light:border-slate-100 transition-colors duration-200"></div>
      <div className="absolute inset-0 rounded-full border-4 border-indigo-400 light:border-indigo-600 border-t-transparent animate-spin transition-colors duration-200"></div>
    </div>
    <span className="text-xs font-semibold text-slate-400 light:text-slate-500 animate-pulse transition-colors duration-200">
      Syncing Startup CRM...
    </span>
  </div>
);

// Layout structural wrapper definition
export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    // Outer wrapper for ultra-wide monitors (> 1440px)
    <div className="min-h-screen bg-slate-900 light:bg-slate-200 flex justify-center transition-colors duration-200">
      {/* Top-level page container bounded to 1440px max width */}
      <div className="w-full max-w-[1440px] min-h-screen bg-slate-950 light:bg-slate-50 text-slate-200 light:text-slate-800 flex flex-row transition-colors duration-200 pb-16 md:pb-0 shadow-2xl relative overflow-hidden">
        
        {/* 1. Permanent navigation sidebar component (Tablet/Desktop) */}
        <Sidebar />
        
        {/* 2. Main content area wrapper (flex-1 fill, relative, flex-col stack) */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Top Header Bar containing search, actions and user widgets */}
          <header className="h-16 border-b border-slate-800 light:border-slate-200 bg-slate-950 light:bg-white px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 transition-colors duration-200">
            
            {/* Left Header: Global quick search simulation */}
            <div className="relative w-full max-w-[200px] sm:max-w-xs hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search prospects..."
                className="w-full pl-9 pr-3 py-2 bg-slate-900 light:bg-slate-50 border border-slate-800 light:border-slate-200/80 text-slate-100 light:text-slate-850 placeholder-slate-400 rounded-lg text-xs font-medium focus:outline-none focus:ring-1.5 focus:ring-indigo-500 focus:bg-slate-900 light:focus:bg-white transition-colors duration-200"
              />
            </div>
            
            {/* Header layout spacer on mobile viewport */}
            <div className="sm:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center hover:bg-slate-900 light:hover:bg-slate-50 rounded-lg text-slate-400 light:text-slate-500 transition-colors duration-200"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Right Header Controls: Action buttons, system alerts counter, and user profile */}
            <div className="flex items-center gap-3 md:gap-4.5 ml-auto">
              
              {/* Light/Dark mode theme switch toggle */}
              <LightModeToggle />

              {/* Notification bell button with active red indicators */}
              <button onClick={() => toast('You have 2 new notifications!', { icon: '🔔' })} className="relative p-2 min-h-[44px] min-w-[44px] flex items-center justify-center bg-slate-900 hover:bg-slate-800/80 light:bg-slate-50 light:hover:bg-slate-100 border border-slate-800 light:border-slate-200 rounded-xl text-slate-400 hover:text-slate-200 light:text-slate-500 light:hover:text-slate-800 transition-all duration-200 cursor-pointer">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500"></span>
              </button>
              
              {/* Divider border */}
              <div className="h-6 w-px bg-slate-800 light:bg-slate-200 transition-colors duration-200 hidden sm:block"></div>

              {/* Operator Avatar and status description */}
              <button onClick={() => toast('Profile details coming soon!', { icon: '👤' })} className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-10 h-10 md:w-8 md:h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center font-bold text-white text-sm md:text-xs shadow-md shadow-indigo-500/10">
                  CR
                </div>
                <div className="flex-col text-left hidden lg:flex">
                  <span className="text-xs font-bold text-slate-200 light:text-slate-800 transition-colors duration-200">C-Suite Reviewer</span>
                  <span className="text-[10px] text-slate-400 light:text-slate-500 font-semibold transition-colors duration-200">CRM Supervisor</span>
                </div>
              </button>

            </div>

          </header>

          {/* Outer scrolling content body canvas */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8">
            <div className="max-w-full xl:max-w-7xl mx-auto">
              {/* Suspense handles lazy components loading */}
              <Suspense fallback={<PageLoader />}>
                <Outlet />
              </Suspense>
            </div>
          </main>

        </div>
        
        {/* 3. Bottom Navigation for Mobile */}
        <BottomNav />

        {/* Mobile Sidebar/Drawer (toggled by Hamburger) */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="relative flex flex-col w-64 max-w-[80%] h-full bg-slate-950 light:bg-white shadow-2xl animate-slide-in-right z-10">
              <div className="flex items-center justify-between p-4 border-b border-slate-800 light:border-slate-200">
                <span className="font-extrabold text-white light:text-slate-900 tracking-tight text-lg">Menu</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 light:hover:bg-slate-100 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-4 flex flex-col gap-4">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search prospects..."
                    className="w-full min-h-[44px] pl-10 pr-3 py-2 bg-slate-900 light:bg-slate-50 border border-slate-800 light:border-slate-200 text-slate-100 light:text-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex flex-col gap-2 mt-4">
                  <button onClick={() => toast('System Settings coming soon!', { icon: '⚙️' })} className="flex w-full items-center gap-4 px-4 py-3 min-h-[44px] rounded-xl text-sm font-bold text-slate-300 bg-slate-900 light:bg-slate-50 cursor-pointer">
                    <Settings className="w-5 h-5" />
                    System Settings
                  </button>
                  <button onClick={() => toast('Support Center coming soon!', { icon: '🆘' })} className="flex w-full items-center gap-4 px-4 py-3 min-h-[44px] rounded-xl text-sm font-bold text-slate-300 bg-slate-900 light:bg-slate-50 cursor-pointer">
                    <HelpCircle className="w-5 h-5" />
                    Support Center
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
