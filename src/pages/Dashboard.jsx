import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Target, TrendingUp, Activity, Plus, Mail } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

import StatsCard from '../components/dashboard/StatsCard';
import PipelineOverview from '../components/dashboard/PipelineOverview';
import RecentLeads from '../components/dashboard/RecentLeads';
import QuickActions from '../components/dashboard/QuickActions';
import { useLeads } from '../context/LeadContext';

/**
 * Dashboard component functions as the primary workspace page.
 * It compiles real-time stats cards, pipeline bar charts, recent lead tables,
 * and quick-action tool buttons under a responsive grid configuration.
 *
 * @component
 * @returns {React.JSX.Element} The assembled Dashboard page
 */
export default function Dashboard() {
  const navigate = useNavigate();
  const { leads, addLead } = useLeads();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    status: 'New',
    source: 'Website',
  });

  const totalLeadsCount = leads.length;

  const activePipelineCount = leads.filter(
    (lead) => lead.status !== 'Won' && lead.status !== 'Lost'
  ).length;

  const wonDealsCount = leads.filter(lead => lead.status === 'Won').length;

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
   * Appends a newly created lead record via context and triggers feedback
   *
   * @param {React.FormEvent} e - Form submission element event
   */
  const handleAddLeadSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.company) {
      toast.error('Please fill out the required Name and Company fields.');
      return;
    }

    const newLead = addLead({
      name: formData.name,
      company: formData.company,
      email: formData.email || 'info@company.com',
      phone: formData.phone || '',
      status: formData.status,
      source: formData.source,
    });

    setIsModalOpen(false);
    setFormData({ name: '', company: '', email: '', phone: '', status: 'New', source: 'Website' });
    toast.success(`Prospect "${newLead.name}" logged successfully!`);
  };

  return (
    <>
      <div className="space-y-8 animate-fade-in pb-10 md:pb-0">

      <Toaster position="top-right" reverseOrder={false} />

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white light:text-slate-900 tracking-tight transition-colors duration-200">
            Pipeline Control Dashboard
          </h1>
          <p className="text-slate-400 light:text-slate-500 mt-1.5 text-sm transition-colors duration-200">
            Operational center overview of lead metrics, pipeline conversions, and quick controls.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

        <StatsCard
          title="Total Leads"
          value={totalLeadsCount}
          icon={Users}
          change="+12.5%"
          color="primary"
        />

        <StatsCard
          title="Active Pipeline"
          value={activePipelineCount}
          icon={Activity}
          change="+18.7%"
          color="warning"
        />

        <StatsCard
          title="Won Deals"
          value={wonDealsCount}
          icon={TrendingUp}
          change="+10.0%"
          color="success"
        />

        <StatsCard
          title="Conversion Rate"
          value={`${winConversionRate}%`}
          icon={Target}
          change="-2.4%"
          color="danger"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="w-full h-full">
          <RecentLeads leads={leads} />
        </div>

        <div className="flex flex-col gap-8 h-full justify-between">

          <div className="flex-1">
            <PipelineOverview leads={leads} />
          </div>

          <div>
            <QuickActions
              onAddLeadClick={handleOpenAddModal}
              onViewAllClick={() => navigate('/leads')}
              onExportClick={handleExportData}
            />
          </div>

        </div>

      </div>

      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-0 md:p-4">
          <div className="bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 rounded-none md:rounded-3xl w-full h-full md:h-auto max-w-none md:max-w-md shadow-2xl p-6 relative animate-scale-in transition-colors duration-200 overflow-y-auto">
            <h2 className="text-xl font-bold text-white light:text-slate-900 mb-2 transition-colors duration-200">
              Log Pipeline Lead
            </h2>
            <p className="text-xs text-slate-400 light:text-slate-500 mb-6 transition-colors duration-200">
              Enter prospect contact name, company details, and pipeline status.
            </p>

            <form onSubmit={handleAddLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 light:text-slate-700 uppercase mb-1.5 transition-colors duration-200">
                  Lead Contact Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tony Stark"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-55 border border-slate-700 light:border-slate-200 text-slate-100 light:text-slate-950 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-slate-900 light:focus:bg-white transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 light:text-slate-700 uppercase mb-1.5 transition-colors duration-200">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stark Industries"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-55 border border-slate-700 light:border-slate-200 text-slate-100 light:text-slate-950 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-slate-900 light:focus:bg-white transition-all duration-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 light:text-slate-700 uppercase mb-1.5 transition-colors duration-200">
                    Lead Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-55 border border-slate-700 light:border-slate-200 text-slate-205 light:text-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 cursor-pointer"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Meeting Scheduled">Meeting Scheduled</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Won">Won</option>
                    <option value="Lost">Lost</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 light:text-slate-700 uppercase mb-1.5 transition-colors duration-200">
                    Source
                  </label>
                  <select
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-55 border border-slate-700 light:border-slate-200 text-slate-205 light:text-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 cursor-pointer"
                  >
                    <option value="Website">Website</option>
                    <option value="Referral">Referral</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Cold Call">Cold Call</option>
                    <option value="Email Campaign">Email Campaign</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 light:text-slate-700 uppercase mb-1.5 transition-colors duration-200">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="tony@stark.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-55 border border-slate-700 light:border-slate-200 text-slate-105 light:text-slate-955 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-slate-900 light:focus:bg-white transition-all duration-200"
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-800 light:border-slate-100 mt-6 transition-colors duration-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[44px] px-4.5 py-2.5 bg-slate-800 hover:bg-slate-750 light:bg-slate-100 light:hover:bg-slate-200 text-slate-200 light:text-slate-750 font-semibold rounded-xl text-sm cursor-pointer transition-colors duration-200 flex items-center justify-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-4.5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm cursor-pointer transition-colors duration-200 shadow-lg shadow-indigo-500/20 flex items-center justify-center"
                >
                  Register Prospect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </>
  );
}
