// Import React and the lazy loading method from core react
import React, { lazy } from 'react';
// Import routing tags from react-router-dom to define the hierarchy
import { Routes, Route } from 'react-router-dom';
// Import the parent shell Layout component
import Layout from '../components/Layout';

// 1. Lazy load the Dashboard page component
// This splits Dashboard code into its own asset block, loaded dynamically on-demand
const Dashboard = lazy(() => import('../pages/Dashboard'));

// 2. Lazy load the Leads CRUD page component
// This ensures lead list table libraries and forms do not bloat initial bundle size
const Leads = lazy(() => import('../pages/Leads'));

// 3. Lazy load the Analytics page component
// Since Analytics relies on heavy Recharts rendering libraries, loading it lazily optimizes startup time
const Analytics = lazy(() => import('../pages/Analytics'));

// 4. Lazy load the custom 404 NotFound component
// Wildcard routes are only fetched when users navigate to invalid locations
const NotFound = lazy(() => import('../pages/NotFound'));

// Main functional component exporting all route configurations
export default function AppRoutes() {
  return (
    // React Router DOM v6 Routes container that checks pathname and switches rendering
    <Routes>
      
      {/* Root Layout wrapper route. All children path elements will render inside Layout's <Outlet /> */}
      <Route path="/" element={<Layout />}>
        
        {/* Child Route: Path '/' renders the Dashboard view */}
        {/* index property tells router to mount this component as the default view for the parent route */}
        <Route index element={<Dashboard />} />
        
        {/* Child Route: Path '/leads' renders the Leads CRUD panel */}
        <Route path="leads" element={<Leads />} />
        
        {/* Child Route: Path '/analytics' renders the charts dashboard panel */}
        <Route path="analytics" element={<Analytics />} />
        
        {/* Wildcard Route: Path '*' matches any undefined URL request */}
        {/* This acts as our fallback 404 page nested inside the layout panel */}
        <Route path="*" element={<NotFound />} />
        
      </Route>

    </Routes>
  );
}
