import React, { useState, useEffect } from 'react';

/**
 * LeadForm component renders a form for creating new leads or editing existing lead profiles.
 * It implements required field validations and validates email formats using regular expressions.
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Object} [props.initialData] - Existing lead data object (used in edit mode)
 * @param {Function} props.onSubmit - Callback triggered when valid data is submitted
 * @param {Function} props.onCancel - Callback triggered to close or cancel the form
 * @returns {React.JSX.Element} The rendered form component
 */
export default function LeadForm({ initialData, onSubmit, onCancel }) {
  // Flag determining if the form is running in Create or Edit mode
  const isEditMode = !!initialData;

  // Local state storing form values
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    status: 'New',
    source: 'Website',
  });

  // Local state storing validation error messages
  const [errors, setErrors] = useState({});

  // Sync state if initialData is provided (triggers on edit mount or change)
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        company: initialData.company || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        status: initialData.status || 'New',
        source: initialData.source || 'Website',
      });
    }
  }, [initialData]);

  // Status and source choice listings matching requirements
  const statusOptions = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];
  const sourceOptions = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'];

  /**
   * Handle dynamic changes in input text fields and dropdown boxes, clearing validation warnings
   *
   * @param {React.ChangeEvent<HTMLInputElement|HTMLSelectElement>} e - Change event
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear validation error for this field once edited
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  /**
   * Perform client-side field validation checkups
   *
   * @returns {boolean} True if validations pass, false otherwise
   */
  const validateForm = () => {
    const nextErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validate Name is filled
    if (!formData.name.trim()) {
      nextErrors.name = 'Contact Name is required.';
    }

    // Validate Company is filled
    if (!formData.company.trim()) {
      nextErrors.company = 'Company Name is required.';
    }

    // Validate Email is filled and formatted correctly
    if (!formData.email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  /**
   * Coordinate form submits, passing validated info to parent callback handlers
   *
   * @param {React.FormEvent} e - Form submission event
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const submitData = {
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      status: formData.status,
      source: formData.source,
    };

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <h2 className="text-xl font-bold text-white light:text-slate-900 mb-2 transition-colors duration-200">
        {isEditMode ? 'Modify Lead Details' : 'Register New Pipeline Lead'}
      </h2>
      <p className="text-xs text-slate-400 light:text-slate-500 mb-6 transition-colors duration-200">
        {isEditMode 
          ? 'Make updates to contact details, deal sizes, or sales stages.' 
          : 'Log a new inbound inquiry or prospecting target account details.'}
      </p>

      {/* Grid: Name & Company */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Field: Name */}
        <div>
          <label className="block text-xs font-bold text-slate-350 light:text-slate-750 uppercase mb-1.5 transition-colors duration-200">
            Contact Name *
          </label>
          <input
            type="text"
            name="name"
            placeholder="e.g. Jean-Luc Picard"
            value={formData.name}
            onChange={handleChange}
            className={`w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-50 border ${
              errors.name ? 'border-danger focus:ring-danger' : 'border-slate-700 light:border-slate-200 focus:ring-indigo-500'
            } text-slate-105 light:text-slate-950 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:bg-slate-900 light:focus:bg-white transition-all duration-200`}
          />
          {errors.name && (
            <p className="text-[11px] text-danger font-semibold mt-1">{errors.name}</p>
          )}
        </div>

        {/* Field: Company */}
        <div>
          <label className="block text-xs font-bold text-slate-350 light:text-slate-750 uppercase mb-1.5 transition-colors duration-200">
            Company Name *
          </label>
          <input
            type="text"
            name="company"
            placeholder="e.g. Starfleet"
            value={formData.company}
            onChange={handleChange}
            className={`w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-50 border ${
              errors.company ? 'border-danger focus:ring-danger' : 'border-slate-700 light:border-slate-200 focus:ring-indigo-500'
            } text-slate-105 light:text-slate-950 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:bg-slate-900 light:focus:bg-white transition-all duration-200`}
          />
          {errors.company && (
            <p className="text-[11px] text-danger font-semibold mt-1">{errors.company}</p>
          )}
        </div>

      </div>

      {/* Grid: Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Field: Email */}
        <div>
          <label className="block text-xs font-bold text-slate-350 light:text-slate-750 uppercase mb-1.5 transition-colors duration-200">
            Email Address *
          </label>
          <input
            type="text"
            name="email"
            placeholder="picard@enterprise.org"
            value={formData.email}
            onChange={handleChange}
            className={`w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-50 border ${
              errors.email ? 'border-danger focus:ring-danger' : 'border-slate-700 light:border-slate-200 focus:ring-indigo-500'
            } text-slate-105 light:text-slate-955 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:bg-slate-900 light:focus:bg-white transition-all duration-200`}
          />
          {errors.email && (
            <p className="text-[11px] text-danger font-semibold mt-1">{errors.email}</p>
          )}
        </div>

        {/* Field: Phone */}
        <div>
          <label className="block text-xs font-bold text-slate-355 light:text-slate-750 uppercase mb-1.5 transition-colors duration-200">
            Phone Number
          </label>
          <input
            type="text"
            name="phone"
            placeholder="+1 (555) 012-3456"
            value={formData.phone}
            onChange={handleChange}
            className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-50 border border-slate-700 light:border-slate-200 text-slate-105 light:text-slate-955 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-slate-900 light:focus:bg-white transition-all duration-200"
          />
        </div>

      </div>

      {/* Grid: Status & Source */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Field: Status */}
        <div>
          <label className="block text-xs font-bold text-slate-355 light:text-slate-750 uppercase mb-1.5 transition-colors duration-200">
            Pipeline Stage Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-50 border border-slate-700 light:border-slate-200 text-slate-200 light:text-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 cursor-pointer"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Field: Lead Source */}
        <div>
          <label className="block text-xs font-bold text-slate-355 light:text-slate-750 uppercase mb-1.5 transition-colors duration-200">
            Lead Attribution Source
          </label>
          <select
            name="source"
            value={formData.source}
            onChange={handleChange}
            className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-800 light:bg-slate-50 border border-slate-700 light:border-slate-200 text-slate-200 light:text-slate-700 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200 cursor-pointer"
          >
            {sourceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
            ))}
          </select>
        </div>

      </div>

      {/* Form Buttons */}
      <div className="flex gap-3 justify-end pt-4 border-t border-slate-800 light:border-slate-100 mt-6 transition-colors duration-200">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] flex items-center justify-center px-4.5 py-2.5 bg-slate-800 hover:bg-slate-750 light:bg-slate-100 light:hover:bg-slate-200 text-slate-200 light:text-slate-750 font-semibold rounded-xl text-sm cursor-pointer transition-colors duration-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="min-h-[44px] flex items-center justify-center px-4.5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm cursor-pointer transition-all shadow-lg shadow-indigo-500/20"
        >
          {isEditMode ? 'Save Updates' : 'Add Prospect'}
        </button>
      </div>

    </form>
  );
}
