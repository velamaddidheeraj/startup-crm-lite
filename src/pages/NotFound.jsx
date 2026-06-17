// Import React library
import React from 'react';
// Import Link component from react-router-dom for SPA navigation
import { Link } from 'react-router-dom';
// Import lucide-react icons for error visualization
import { AlertTriangle, Home, ChevronRight, Compass } from 'lucide-react';

// Definition of the 404 NotFound component page
export default function NotFound() {
  return (
    // Centered flex viewport layout with gradients and subtle animations
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center animate-fade-in">
      
      {/* Decorative portal graphic element */}
      <div className="relative mb-8 flex justify-center items-center">
        
        {/* Glow halo background rings */}
        <div className="absolute w-48 h-48 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute w-32 h-32 bg-violet-500/20 dark:bg-violet-500/30 rounded-full blur-2xl"></div>
        
        {/* Floating icon representing navigation/compass loss */}
        <div className="relative p-6 bg-white dark:bg-slate-900 border-2 border-dashed border-indigo-200 dark:border-indigo-900/60 rounded-full shadow-2xl animate-bounce duration-1000">
          <Compass className="w-16 h-16 text-indigo-600 dark:text-indigo-400" />
        </div>

        {/* Mini warning badge overlayed */}
        <div className="absolute bottom-0 right-2 p-1.5 bg-rose-500 text-white rounded-full border-4 border-slate-50 dark:border-slate-950">
          <AlertTriangle className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* Main Text Content */}
      <div className="max-w-md space-y-4">
        
        {/* Giant HTTP status code heading */}
        <h1 className="text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 dark:from-indigo-400 dark:via-indigo-500 dark:to-violet-500 select-none">
          404
        </h1>
        
        {/* Human-readable error description */}
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Page Not Found
        </h2>
        
        {/* Explanatory helpful message copy */}
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-sm mx-auto">
          The requested route does not exist or was moved to another directory. Let's guide you back to your pipeline control room.
        </p>

        {/* Buttons/CTA area to return back home safely */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          
          {/* Action button redirecting to Dashboard */}
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-600/30 hover:-translate-y-0.5 transition-all cursor-pointer text-sm"
          >
            <Home className="w-4 h-4" />
            Go to Dashboard
          </Link>
          
          {/* Helper feedback link */}
          <a
            href="mailto:support@startupcrm.io"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1 text-slate-500 hover:text-slate-700 dark:text-slate-450 dark:hover:text-slate-300 font-semibold px-5 py-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-900/50 transition-all text-sm"
          >
            Report Issue
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
}
