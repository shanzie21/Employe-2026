import React, { useState, useEffect } from 'react';
import { useEmployees } from '../context/EmployeeContext';
import { X, Eye, EyeOff, ShieldAlert, Phone, Mail, MapPin, Calendar, Briefcase, Landmark, User, FileText } from 'lucide-react';

export default function EmployeeDetailDrawer({ employee, isOpen, onClose }) {
  const { logUnmaskAction } = useEmployees();

  // Local state for unmasking
  const [unmaskSalary, setUnmaskSalary] = useState(false);
  const [unmaskSsn, setUnmaskSsn] = useState(false);

  // Reset masking states when switching employees
  useEffect(() => {
    setUnmaskSalary(false);
    setUnmaskSsn(false);
  }, [employee]);

  if (!isOpen || !employee) return null;

  const handleToggleSalary = () => {
    if (!unmaskSalary) {
      // Record audit action
      logUnmaskAction(employee.id, 'salary');
    }
    setUnmaskSalary(!unmaskSalary);
  };

  const handleToggleSsn = () => {
    if (!unmaskSsn) {
      // Record audit action
      logUnmaskAction(employee.id, 'SSN');
    }
    setUnmaskSsn(!unmaskSsn);
  };

  // Helper to format currency
  const formatCurrency = (val) => {
    const num = parseFloat(val);
    if (isNaN(num)) return '$0';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
  };

  // Timeline node style helpers
  const getTimelineIcon = (type) => {
    switch (type) {
      case 'creation':
        return 'bg-emerald-500 ring-emerald-500/20';
      case 'update':
        return 'bg-cyan-500 ring-cyan-500/20';
      case 'archive':
        return 'bg-red-500 ring-red-500/20';
      case 'restore':
        return 'bg-[#00E5FF] ring-cyan-500/20';
      case 'unmask_audit':
        return 'bg-amber-500 ring-amber-500/20';
      default:
        return 'bg-slate-500 ring-slate-500/20';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-body select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md animate-slide-in">
          <div className="h-full flex flex-col py-6 border-l shadow-2xl overflow-y-auto
            dark:bg-[#0E1320] dark:border-slate-800 dark:text-slate-100
            light:bg-white light:border-slate-200 light:text-slate-800">
            
            {/* Header */}
            <div className="px-6 flex items-center justify-between border-b dark:border-slate-800 light:border-slate-200 pb-4">
              <h2 className="text-xl font-bold font-heading">
                Personnel Profile File
              </h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg border dark:border-slate-850 dark:hover:bg-slate-800 light:border-slate-200 light:hover:bg-slate-50 text-slate-400 dark:hover:text-slate-100 hover:text-slate-900 transition-all"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Profile Overview Banner */}
            <div className="px-6 py-5 flex items-center gap-4 bg-slate-500/5 border-b dark:border-slate-800/50 light:border-slate-150">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="h-16 w-16 rounded-2xl object-cover border-2 dark:border-slate-800 light:border-slate-100"
              />
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold dark:text-cyan-400 light:text-[#059669] tracking-widest uppercase">
                  {employee.id}
                </span>
                <h3 className="text-lg font-bold font-heading leading-tight truncate">
                  {employee.name}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-400 font-semibold uppercase mt-0.5 tracking-wider">
                  {employee.department} • {employee.role}
                </p>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 px-6 py-6 space-y-6">
              
              {/* Personal Details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Contact Coordinates
                </h4>
                <div className="grid grid-cols-1 gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-300">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>{employee.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>{employee.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>{employee.location}</span>
                  </div>
                </div>
              </div>

              {/* Employment details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Employment Details
                </h4>
                <div className="grid grid-cols-1 gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-300">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>Joined: {new Date(employee.hireDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Briefcase className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>Current Status: <span className="font-bold">{employee.status}</span></span>
                  </div>
                </div>
              </div>

              {/* SECURE MASKED DATA */}
              <div className="space-y-3.5 p-4 rounded-xl border dark:border-slate-800/80 light:border-slate-200 bg-slate-500/5 relative overflow-hidden">
                <div className="flex items-center gap-1.5 border-b dark:border-slate-800/60 light:border-slate-200 pb-2">
                  <ShieldAlert className="h-4 w-4 text-amber-500" />
                  <span className="text-xs font-bold uppercase tracking-wider dark:text-slate-200 light:text-slate-700">
                    Restricted Secure Ledger
                  </span>
                </div>

                <div className="space-y-3.5">
                  {/* SSN Field */}
                  <div className="flex justify-between items-center text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">National ID / SSN</span>
                      <p className="font-mono font-bold dark:text-slate-100 light:text-slate-800">
                        {unmaskSsn ? employee.ssn : 'XXX-XX-XXXX (Masked)'}
                      </p>
                    </div>
                    <button
                      onClick={handleToggleSsn}
                      title={unmaskSsn ? 'Mask Social Security Number' : 'Unmask SSN (Will Audit)'}
                      className="p-1.5 rounded-lg border dark:border-slate-800 dark:bg-slate-900 dark:hover:text-[#00E5FF] dark:hover:border-[#00E5FF]/40 light:border-slate-200 light:bg-white light:hover:text-emerald-600 light:hover:border-emerald-200 transition-all duration-200"
                    >
                      {unmaskSsn ? <EyeOff className="h-4 w-4 text-slate-500" /> : <Eye className="h-4 w-4 text-amber-500 dark:text-[#00E5FF]" />}
                    </button>
                  </div>

                  {/* Salary Field */}
                  <div className="flex justify-between items-center text-xs">
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Annual Contract Salary</span>
                      <p className="font-mono font-bold dark:text-slate-100 light:text-slate-800">
                        {unmaskSalary ? formatCurrency(employee.salary) : '•••••••• (Masked)'}
                      </p>
                    </div>
                    <button
                      onClick={handleToggleSalary}
                      title={unmaskSalary ? 'Mask Salary Data' : 'Unmask Salary Data (Will Audit)'}
                      className="p-1.5 rounded-lg border dark:border-slate-800 dark:bg-slate-900 dark:hover:text-[#00E5FF] dark:hover:border-[#00E5FF]/40 light:border-slate-200 light:bg-white light:hover:text-emerald-600 light:hover:border-emerald-200 transition-all duration-200"
                    >
                      {unmaskSalary ? <EyeOff className="h-4 w-4 text-slate-500" /> : <Eye className="h-4 w-4 text-amber-500 dark:text-[#00E5FF]" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* TIMELINE ACTIVITY LOG */}
              <div className="space-y-4 pt-2 border-t dark:border-slate-800 light:border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Profile History Ledger
                </h4>
                
                <div className="flow-root">
                  <ul className="-mb-8">
                    {employee.timeline && employee.timeline.map((node, nodeIdx) => (
                      <li key={node.id}>
                        <div className="relative pb-8">
                          {nodeIdx !== employee.timeline.length - 1 ? (
                            <span className="absolute top-4 left-2.5 -ml-px h-full w-0.5 bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
                          ) : null}
                          
                          <div className="relative flex space-x-3 items-start">
                            <div>
                              <span className={`h-5 w-5 rounded-full flex items-center justify-center ring-4 ring-offset-0 dark:ring-slate-900 light:ring-white shrink-0 ${getTimelineIcon(node.type)}`} />
                            </div>
                            
                            <div className="min-w-0 flex-1 py-0 pt-0.5">
                              <p className="text-xs font-bold dark:text-slate-200 light:text-slate-800">
                                {node.description}
                              </p>
                              
                              <div className="mt-1 flex items-center justify-between text-[9px] text-slate-500">
                                <span>Operated by <span className="font-semibold text-slate-400 dark:text-slate-400">{node.admin}</span></span>
                                <span className="font-mono">{new Date(node.timestamp).toLocaleDateString()} {new Date(node.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
