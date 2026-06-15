import React, { useState, useEffect } from 'react';
import { X, ShieldAlert } from 'lucide-react';

export default function ArchiveModal({ isOpen, onClose, employeeToArchive, onConfirm }) {
  const [typedName, setTypedName] = useState('');
  
  // Reset typed name when employee shifts
  useEffect(() => {
    setTypedName('');
  }, [employeeToArchive, isOpen]);

  if (!isOpen || !employeeToArchive) return null;

  const isMatched = typedName.trim() === employeeToArchive.name;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isMatched) {
      onConfirm(employeeToArchive.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 font-body select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Box */}
      <div className="relative rounded-3xl border w-full max-w-md shadow-2xl glass-panel animate-scale-up overflow-hidden
        dark:bg-[#0E1320] dark:border-slate-800 dark:text-slate-100
        light:bg-white light:border-slate-200 light:text-slate-800">
        
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b dark:border-slate-800 light:border-slate-200 bg-red-500/5">
          <h3 className="text-sm font-bold font-heading flex items-center gap-2 text-red-500">
            <ShieldAlert className="h-5 w-5" />
            Security Access Confirmation
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border dark:border-slate-850 dark:hover:bg-slate-800 light:border-slate-200 light:hover:bg-slate-50 text-slate-400 dark:hover:text-slate-100 hover:text-slate-900 transition-all"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="text-xs text-slate-400 leading-relaxed space-y-2">
            <p>
              You are initiating the archival procedure for employee record:
            </p>
            <div className="p-3 bg-slate-900/60 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl">
              <p className="font-bold dark:text-slate-100 light:text-slate-800">{employeeToArchive.name}</p>
              <p className="font-mono text-[10px] text-[#00E5FF] dark:text-[#00E5FF] light:text-[#059669]">{employeeToArchive.id} • {employeeToArchive.role}</p>
            </div>
            <p>
              This is a soft-delete operation. The employee will be moved to the <span className="font-bold text-red-500">Archived</span> registry.
            </p>
            <p>
              To confirm this action, please type the employee's name <strong className="dark:text-slate-200 light:text-slate-700">"{employeeToArchive.name}"</strong> in the field below:
            </p>
          </div>

          <div>
            <input
              type="text"
              required
              placeholder="Type employee's full name to confirm..."
              value={typedName}
              onChange={(e) => setTypedName(e.target.value)}
              className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-red-500 transition-all"
            />
          </div>

          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200
                dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-800
                light:border-slate-200 light:bg-white light:text-slate-700 light:hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isMatched}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-red-500/10"
            >
              Confirm Archival
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
