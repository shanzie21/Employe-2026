import React, { useState, useEffect } from 'react';
import { useEmployees } from '../context/EmployeeContext';
import { X, ArrowRight, ArrowLeft, ShieldCheck, User, Briefcase, Lock, Check } from 'lucide-react';

const AVATAR_TEMPLATES = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', // Male 1
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', // Female 1
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', // Female 2
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', // Male 2
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150', // Male 3
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150', // Female 3
];

const DEPT_OPTIONS = ['Engineering', 'Product', 'Design', 'Sales', 'Operations', 'Growth', 'People'];
const STATUS_OPTIONS = ['Active', 'Remote', 'On Leave', 'Onboarding'];

export default function EmployeeModal({ isOpen, onClose, employeeToEdit }) {
  const { registerEmployee, updateEmployee } = useEmployees();
  
  const [step, setStep] = useState(1);
  const isEditMode = !!employeeToEdit;

  // Form State
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    location: '',
    avatar: AVATAR_TEMPLATES[0],
    department: DEPT_OPTIONS[0],
    role: '',
    status: STATUS_OPTIONS[0],
    hireDate: new Date().toISOString().split('T')[0],
    salary: '',
    ssn: ''
  });

  // Load employee data on edit, otherwise set defaults
  useEffect(() => {
    if (employeeToEdit) {
      setFormData(employeeToEdit);
      setStep(1);
    } else {
      setFormData({
        id: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
        name: '',
        email: '',
        phone: '',
        location: '',
        avatar: AVATAR_TEMPLATES[0],
        department: DEPT_OPTIONS[0],
        role: '',
        status: STATUS_OPTIONS[0],
        hireDate: new Date().toISOString().split('T')[0],
        salary: '',
        ssn: ''
      });
      setStep(1);
    }
  }, [employeeToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const validateStep = () => {
    if (step === 1) {
      if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.location.trim()) {
        alert('Please complete all contact information fields.');
        return false;
      }
      if (!formData.email.includes('@')) {
        alert('Please enter a valid email address.');
        return false;
      }
    } else if (step === 2) {
      if (!formData.id.trim() || !formData.role.trim() || !formData.hireDate) {
        alert('Please enter complete employment credentials.');
        return false;
      }
      if (!/^EMP-\d{4}$/.test(formData.id)) {
        alert('Employee ID format must be EMP-XXXX (e.g. EMP-1024).');
        return false;
      }
    } else if (step === 3) {
      if (!formData.salary || !formData.ssn.trim()) {
        alert('Please complete all security ledger fields.');
        return false;
      }
      if (!/^\d{3}-\d{2}-\d{4}$/.test(formData.ssn)) {
        alert('SSN must match format: XXX-XX-XXXX (e.g. 123-45-6789).');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    if (isEditMode) {
      updateEmployee(employeeToEdit.id, formData);
    } else {
      registerEmployee(formData);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 font-body select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Box */}
      <div className="relative rounded-3xl border w-full max-w-lg shadow-2xl glass-panel animate-scale-up overflow-hidden
        dark:bg-[#0E1320] dark:border-slate-800 dark:text-slate-100
        light:bg-white light:border-slate-200 light:text-slate-800">
        
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b dark:border-slate-800 light:border-slate-200">
          <h3 className="text-lg font-bold font-heading">
            {isEditMode ? 'Edit Profile Record' : 'Register Core Employee'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border dark:border-slate-850 dark:hover:bg-slate-800 light:border-slate-200 light:hover:bg-slate-50 text-slate-400 dark:hover:text-slate-100 hover:text-slate-900 transition-all"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Multi-Step Wizard Indicator */}
        <div className="px-6 py-4 bg-slate-500/5 flex items-center justify-around border-b dark:border-slate-800/40 light:border-slate-150 text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
          <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-[#00E5FF] dark:text-[#00E5FF] light:text-[#059669]' : ''}`}>
            <span className={`h-5 w-5 rounded-full flex items-center justify-center border font-mono ${step >= 1 ? 'border-cyan-500 dark:bg-cyan-500/10 light:bg-emerald-50' : 'border-slate-800'}`}>1</span>
            <span>Personal</span>
          </div>
          <div className="h-px w-8 bg-slate-800" />
          <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-[#00E5FF] dark:text-[#00E5FF] light:text-[#059669]' : ''}`}>
            <span className={`h-5 w-5 rounded-full flex items-center justify-center border font-mono ${step >= 2 ? 'border-cyan-500 dark:bg-cyan-500/10 light:bg-emerald-50' : 'border-slate-800'}`}>2</span>
            <span>Employment</span>
          </div>
          <div className="h-px w-8 bg-slate-800" />
          <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-[#00E5FF] dark:text-[#00E5FF] light:text-[#059669]' : ''}`}>
            <span className={`h-5 w-5 rounded-full flex items-center justify-center border font-mono ${step >= 3 ? 'border-cyan-500 dark:bg-cyan-500/10 light:bg-emerald-50' : 'border-slate-800'}`}>3</span>
            <span>Security</span>
          </div>
        </div>

        {/* Wizard Form */}
        <form onSubmit={handleSubmit}>
          
          <div className="p-6 space-y-4">
            
            {/* STEP 1: PERSONAL COORDINATES */}
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <User className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Personal Info</span>
                  </div>
                  <hr className="dark:border-slate-800/60 light:border-slate-100" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="j.doe@enterprise.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Phone Number</label>
                    <input
                      type="text"
                      required
                      placeholder="+1 (555) 012-3456"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Location Coordinate</label>
                    <input
                      type="text"
                      required
                      placeholder="Seattle, WA"
                      value={formData.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                {/* Avatar templates selector */}
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold text-slate-500">Avatar Selection</label>
                  <div className="flex flex-wrap gap-2">
                    {AVATAR_TEMPLATES.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleChange('avatar', imgUrl)}
                        className={`h-11 w-11 rounded-xl overflow-hidden border-2 transition-all relative ${
                          formData.avatar === imgUrl 
                            ? 'border-cyan-500 scale-105 shadow-sm' 
                            : 'border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <img src={imgUrl} alt="Avatar option" className="h-full w-full object-cover" />
                        {formData.avatar === imgUrl && (
                          <div className="absolute inset-0 bg-cyan-500/10 flex items-center justify-center">
                            <Check className="h-4 w-4 text-[#00E5FF]" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                  {/* Custom URL Option */}
                  <div className="pt-1">
                    <label className="block text-[9px] uppercase font-bold text-slate-500 mb-1">Or Custom Avatar URL</label>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/..."
                      value={formData.avatar}
                      onChange={(e) => handleChange('avatar', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-1.5 text-[11px] focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: EMPLOYMENT INFORMATION */}
            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <Briefcase className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Contract Details</span>
                  </div>
                  <hr className="dark:border-slate-800/60 light:border-slate-100" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <div className="flex justify-between mb-1.5">
                      <label className="block text-[10px] uppercase font-bold text-slate-500">Employee ID</label>
                      <span className="text-[8px] text-cyan-400 font-mono font-bold">EMP-XXXX</span>
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="EMP-1024"
                      value={formData.id}
                      onChange={(e) => handleChange('id', e.target.value)}
                      disabled={isEditMode}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 disabled:opacity-50"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Role Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lead Engineer"
                      value={formData.role}
                      onChange={(e) => handleChange('role', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-3 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Sector / Dept</label>
                    <select
                      value={formData.department}
                      onChange={(e) => handleChange('department', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 cursor-pointer"
                    >
                      {DEPT_OPTIONS.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-3 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Status Protocol</label>
                    <select
                      value={formData.status}
                      onChange={(e) => handleChange('status', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 cursor-pointer"
                    >
                      {STATUS_OPTIONS.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-3 sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Hire Join Date</label>
                    <input
                      type="date"
                      required
                      value={formData.hireDate}
                      onChange={(e) => handleChange('hireDate', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: SECURITY & RESTRICTED INFORMATION */}
            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <Lock className="h-3.5 w-3.5 text-amber-500" />
                    <span>Restricted Secure Ledger</span>
                  </div>
                  <hr className="dark:border-slate-800/60 light:border-slate-100" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Annual Salary (USD)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 110000"
                      value={formData.salary}
                      onChange={(e) => handleChange('salary', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 font-mono"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <label className="block text-[10px] uppercase font-bold text-slate-500">National ID / SSN</label>
                      <span className="text-[8px] text-[#00E5FF] font-mono font-bold">XXX-XX-XXXX</span>
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="409-18-2048"
                      value={formData.ssn}
                      onChange={(e) => handleChange('ssn', e.target.value)}
                      className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 font-mono"
                    />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-dashed dark:border-slate-800/80 bg-amber-500/5 text-amber-500 text-[10px] font-semibold flex gap-2.5">
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                  <div>
                    <span className="uppercase text-slate-200 font-bold block mb-0.5">Zero-Trust Protocol Auditing</span>
                    SSN and Salary indices will be encrypted in local storage immediately. Any visual unmask check is recorded dynamically in the system ledger.
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Form Actions Footer */}
          <div className="px-6 py-4 border-t dark:border-slate-800 light:border-slate-200 flex justify-between bg-slate-500/5">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200
                  dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800
                  light:border-slate-200 light:bg-white light:text-slate-700 light:hover:bg-slate-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200
                  dark:bg-slate-800 dark:text-[#00E5FF] dark:hover:bg-slate-700
                  light:bg-emerald-50 light:text-[#059669] light:hover:bg-emerald-100"
              >
                Next Step
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold transition-all duration-200 shadow-sm
                  dark:bg-gradient-to-r dark:from-cyan-400 dark:to-indigo-500 dark:text-slate-950 dark:hover:opacity-90
                  light:bg-gradient-to-r light:from-emerald-500 light:to-teal-600 light:text-white light:hover:opacity-90"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {isEditMode ? 'Commit Updates' : 'Provision File'}
              </button>
            )}
          </div>

        </form>

      </div>
    </div>
  );
}
