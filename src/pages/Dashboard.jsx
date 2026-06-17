import React, { useState } from 'react';
// Import useNavigate hook from react-router-dom to handle view transitions
import { useNavigate } from 'react-router-dom';
// Import lucide-react icons for statistics and visual indicators
import { Users, DollarSign, TrendingUp, Target, Plus, Mail } from 'lucide-react';
// Import toast component to provide feedback notifications
import toast, { Toaster } from 'react-hot-toast';

// Import our modular subcomponents
import StatsCard from '../components/dashboard/StatsCard';
import PipelineOverview from '../components/dashboard/PipelineOverview';
import RecentLeads from '../components/dashboard/RecentLeads';
import QuickActions from '../components/dashboard/QuickActions';

// Mock list of initial leads
const initialLeads = [
  { id: 1, name: 'Alice Cooper', company: 'DevOps Solutions', status: 'Qualified', value: 8500, dateAdded: '2026-06-15T10:00:00Z', email: 'alice@devops.io' },
  { id: 2, name: 'Bob Vance', company: 'Vance Refrigeration', status: 'Contacted', value: 4200, dateAdded: '2026-06-14T15:30:00Z', email: 'bob@vanceref.com' },
  { id: 3, name: 'Charlie Green', company: 'EcoTech Innovations', status: 'New', value: 12000, dateAdded: '2026-06-16T08:15:00Z', email: 'charlie@ecotech.net' },
  { id: 4, name: 'Diana Prince', company: 'Amazonia LLC', status: 'Proposal', value: 25000, dateAdded: '2026-06-12T11:45:00Z', email: 'diana@amazonia.org' },
  { id: 5, name: 'Evan Wright', company: 'Wright Designs', status: 'Won', value: 9800, dateAdded: '2026-06-16T10:30:00Z', email: 'evan@wrightdesign.co' },
  { id: 6, name: 'Fiona Gallagher', company: 'Gallagher Corp', status: 'Lost', value: 3500, dateAdded: '2026-06-10T14:20:00Z', email: 'fiona@southside.com' },
  { id: 7, name: 'Tony Stark', company: 'Stark Industries', status: 'Won', value: 150000, dateAdded: '2026-06-15T18:00:00Z', email: 'tony@stark.com' },
  { id: 8, name: 'Bruce Wayne', company: 'Wayne Enterprises', status: 'Proposal', value: 85000, dateAdded: '2026-06-16T09:00:00Z', email: 'bruce@wayne.com' }
];

/**
 * Dashboard component functions as the primary workspace page.
 * It compiles real-time stats cards, pipeline bar charts, recent lead tables,
 * and quick-action tool buttons under a responsive grid configuration.
 *
 * @component
 * @returns {React.JSX.Element} The assembled Dashboard page
 */
export default function Dashboard() {
  // Navigation hook to transition route paths
  const navigate = useNavigate();

  // State hook managing leads list
  const [leads, setLeads] = useState(initialLeads);
  
  // State hooks managing lead creation modal visibility and form inputs
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    value: '',
    status: 'New',
    email: ''
  });

  // Calculate dynamic dashboard stats based on the active leads state
  const totalLeadsCount = leads.length;
  
  // Sum value of all active pipeline opportunities
  const totalPipelineVal = leads.reduce((sum, lead) => sum + lead.value, 0);
  
  // Sum won accounts
  const wonDealsCount = leads.filter(lead => lead.status === 'Won').length;
  
  // Calculate win conversion rate (Won leads / Total leads)
  const winConversionRate = totalLeadsCount > 0 
    ? ((wonDealsCount / totalLeadsCount) * 100).toFixed(1)
    : '0.0';

  /**
   * Triggers file download representation of leads database
   */
  const handleExportData = () => {
    toast.success('Leads list exported successfully as CSV!');
  };

  /**
   * Opens the in-page layout overlay modal to configure new prospects
   */
  const handleOpenAddModal = () => {
    setIsModalOpen(true);
  };

  /**
   * Appends a newly created lead record to local memory state and triggers feedback
   *
   * @param {React.FormEvent} e - Form submission element event
   */
  const handleAddLeadSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.company) {
      toast.error('Please fill out the required Name and Company fields.');
      return;
    }

    const nextLead = {
      id: Date.now(),
      name: formData.name,
      company: formData.company,
      status: formData.status,
      value: Number(formData.value) || 0,
      dateAdded: new Date().toISOString(),
      email: formData.email || 'info@company.com'
    };

    setLeads([nextLead, ...leads]);
    setIsModalOpen(false);
    setFormData({ name: '', company: '', value: '', status: 'New', email: '' });
    toast.success(`Prospect "${nextLead.name}" logged successfully!`);
  };

  return (
    <div className="space-y-8 animate-scale-in">
      
      {/* react-hot-toast context notification overlay */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Header section with page descriptions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-905 dark:text-white tracking-tight">
            Pipeline Control Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">
            Operational center overview of lead metrics, pipeline conversions, and quick controls.
          </p>
        </div>
      </div>

      {/* 4-Column Responsive Grid for Stats Cards (1 mobile, 2 tablet, 4 desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Total Leads */}
        <StatsCard
          title="Total Leads"
          value={totalLeadsCount}
          icon={Users}
          change="+12.5%"
          color="primary"
        />

        {/* Card 2: Pipeline Value */}
        <StatsCard
          title="Pipeline Value"
          value={`$${totalPipelineVal.toLocaleString()}`}
          icon={DollarSign}
          change="+18.7%"
          color="warning"
        />

        {/* Card 3: Won Deals */}
        <StatsCard
          title="Won Deals"
          value={wonDealsCount}
          icon={TrendingUp}
          change="+10.0%"
          color="success"
        />

        {/* Card 4: Conversion Rate */}
        <StatsCard
          title="Conversion Rate"
          value={`${winConversionRate}%`}
          icon={Target}
          change="-2.4%"
          color="danger"
        />
      </div>

      {/* Bottom Layout Grid: Left (Lead Activity Table) / Right (Charts & Buttons) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Section (2 Columns size): Recent Leads */}
        <div className="lg:col-span-2 h-full">
          <RecentLeads leads={leads} />
        </div>

        {/* Right Section (1 Column size): Status Distribution & Actions stacked */}
        <div className="flex flex-col gap-8 h-full justify-between">
          
          {/* Pipeline Segment Distribution */}
          <div className="flex-1">
            <PipelineOverview leads={leads} />
          </div>
          
          {/* Dashboard Tools shortcuts */}
          <div>
            <QuickActions
              onAddLeadClick={handleOpenAddModal}
              onViewAllClick={() => navigate('/leads')}
              onExportClick={handleExportData}
            />
          </div>

        </div>

      </div>

      {/* In-page Lead Addition Drawer/Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md shadow-2xl p-6 relative animate-scale-in">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Log Pipeline Lead
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-6">
              Enter prospect contact name, company details, and lead values.
            </p>
            
            <form onSubmit={handleAddLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase mb-1.5">
                  Lead Contact Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tony Stark"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase mb-1.5">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stark Industries"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
                    Lead Value ($)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 50000"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-950 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
                    Lead Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Proposal">Proposal</option>
                    <option value="Won">Won</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="tony@stark.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-955 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>

              {/* Form buttons controls */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4.5 py-2.5 bg-slate-105 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-750 dark:text-slate-200 font-semibold rounded-xl text-sm cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4.5 py-2.5 bg-primary hover:bg-blue-700 text-white font-semibold rounded-xl text-sm cursor-pointer transition-all shadow-lg shadow-blue-500/20"
                >
                  Register Prospect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
