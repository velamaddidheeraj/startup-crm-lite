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
    value: '',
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
        value: initialData.value !== undefined ? initialData.value : '',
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

    // Build the submit data object
    const submitData = {
      ...formData,
      value: Number(formData.value) || 0,
    };

    // If edit mode, make sure to preserve ID and date attributes
    if (isEditMode) {
      submitData.id = initialData.id;
      submitData.dateAdded = initialData.dateAdded;
    }

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        {isEditMode ? 'Modify Lead Details' : 'Register New Pipeline Lead'}
      </h2>
      <p className="text-xs text-slate-450 dark:text-slate-500 mb-6">
        {isEditMode 
          ? 'Make updates to contact details, deal sizes, or sales stages.' 
          : 'Log a new inbound inquiry or prospecting target account details.'}
      </p>

      {/* Grid: Name & Company */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Field: Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase mb-1.5">
            Contact Name *
          </label>
          <input
            type="text"
            name="name"
            placeholder="e.g. Jean-Luc Picard"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border ${
              errors.name ? 'border-danger focus:ring-danger' : 'border-slate-200 dark:border-slate-700 focus:ring-primary'
            } text-slate-950 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:bg-white`}
          />
          {errors.name && (
            <p className="text-[11px] text-danger font-semibold mt-1">{errors.name}</p>
          )}
        </div>

        {/* Field: Company */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
            Company Name *
          </label>
          <input
            type="text"
            name="company"
            placeholder="e.g. Starfleet"
            value={formData.company}
            onChange={handleChange}
            className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border ${
              errors.company ? 'border-danger focus:ring-danger' : 'border-slate-200 dark:border-slate-700 focus:ring-primary'
            } text-slate-950 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:bg-white`}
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
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
            Email Address *
          </label>
          <input
            type="text"
            name="email"
            placeholder="picard@enterprise.org"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border ${
              errors.email ? 'border-danger focus:ring-danger' : 'border-slate-200 dark:border-slate-700 focus:ring-primary'
            } text-slate-955 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:bg-white`}
          />
          {errors.email && (
            <p className="text-[11px] text-danger font-semibold mt-1">{errors.email}</p>
          )}
        </div>

        {/* Field: Phone */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
            Phone Number
          </label>
          <input
            type="text"
            name="phone"
            placeholder="+1 (555) 012-3456"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-955 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
          />
        </div>

      </div>

      {/* Grid: Deal Value & Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Field: Deal Value */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
            Estimated Deal Value ($)
          </label>
          <input
            type="number"
            name="value"
            placeholder="e.g. 15000"
            value={formData.value}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-955 dark:text-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
          />
        </div>

        {/* Field: Status */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
            Pipeline Stage Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Field: Lead Source */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-355 uppercase mb-1.5">
          Lead Attribution Source
        </label>
        <select
          name="source"
          value={formData.source}
          onChange={handleChange}
          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-202 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
        >
          {sourceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
          ))}
        </select>
      </div>

      {/* Form Buttons */}
      <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="px-4.5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-750 dark:text-slate-200 font-semibold rounded-xl text-sm cursor-pointer transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4.5 py-2.5 bg-primary hover:bg-blue-700 text-white font-semibold rounded-xl text-sm cursor-pointer transition-all shadow-lg shadow-blue-500/20"
        >
          {isEditMode ? 'Save Updates' : 'Add Prospect'}
        </button>
      </div>

    </form>
  );
}
