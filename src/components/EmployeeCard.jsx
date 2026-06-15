import React from 'react';
import { Eye, Edit2, Trash2, Mail, MapPin, Phone, ShieldAlert, ArrowLeftRight } from 'lucide-react';

export default function EmployeeCard({ employee, onInspect, onEdit, onArchive, onRestore }) {
  const { id, name, email, phone, location, avatar, department, role, status } = employee;

  // Helper for Status Pill Styles
  const getStatusPillClass = (status) => {
    switch (status) {
      case 'Active':
        return 'dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 light:bg-emerald-50 light:text-emerald-700 light:border-emerald-100';
      case 'Remote':
        return 'dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20 light:bg-cyan-50 light:text-cyan-700 light:border-cyan-100';
      case 'On Leave':
        return 'dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20 light:bg-amber-50 light:text-amber-700 light:border-amber-100';
      case 'Onboarding':
        return 'dark:bg-pink-500/10 dark:text-pink-400 dark:border-pink-500/20 light:bg-pink-50 light:text-pink-700 light:border-pink-100';
      case 'Archived':
        return 'dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20 light:bg-red-50 light:text-red-700 light:border-red-100';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className={`group relative rounded-2xl border p-5 overflow-hidden transition-all duration-300 glow-on-hover
      dark:bg-[#0E1320] dark:border-slate-800/80
      light:bg-white light:border-slate-200 light:shadow-sm ${status === 'Archived' ? 'opacity-85' : ''}`}>
      
      {/* Top Section: Avatar and Status Badge */}
      <div className="flex items-start justify-between">
        <div className="relative">
          <img
            src={avatar}
            alt={name}
            className="h-16 w-16 rounded-2xl object-cover border-2 dark:border-slate-800 light:border-slate-100"
          />
          {status === 'Archived' && (
            <div className="absolute -top-1 -left-1 p-1 rounded-full bg-red-500 text-white" title="Soft-Deleted/Archived">
              <ShieldAlert className="h-3.5 w-3.5" />
            </div>
          )}
        </div>

        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${getStatusPillClass(status)}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${
            status === 'Active' ? 'bg-emerald-400' :
            status === 'Remote' ? 'bg-cyan-400' :
            status === 'On Leave' ? 'bg-amber-400' :
            status === 'Onboarding' ? 'bg-pink-400' : 'bg-red-400'
          }`} />
          {status}
        </span>
      </div>

      {/* Profile Details */}
      <div className="mt-4 space-y-1">
        <span className="text-[10px] font-bold font-mono dark:text-cyan-400/85 light:text-emerald-600/85 tracking-widest uppercase">
          {id}
        </span>
        <h3 className="text-base font-bold font-heading dark:text-slate-100 light:text-slate-800 leading-tight">
          {name}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          {role}
        </p>
      </div>

      {/* Department Banner Tag */}
      <div className="mt-3.5 inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider
        dark:bg-slate-900 dark:text-slate-400
        light:bg-slate-50 light:text-slate-600 border dark:border-slate-800/50 light:border-slate-200/50">
        {department}
      </div>

      {/* Divider */}
      <hr className="my-4 dark:border-slate-800/60 light:border-slate-100" />

      {/* Info Contacts Grid */}
      <div className="space-y-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          <span className="truncate">{email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          <span>{phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          <span>{location}</span>
        </div>
      </div>

      {/* HOVER ACTIONS SLIDING DRAWER MENU (Slides in from the right edge) */}
      <div className="absolute right-0 top-0 bottom-0 w-14 border-l flex flex-col justify-center items-center gap-3.5 transition-transform duration-350 ease-out translate-x-full group-hover:translate-x-0 z-20
        dark:bg-[#090D16]/95 dark:border-slate-850
        light:bg-slate-50/95 light:border-slate-250">
        
        {/* Inspect/Details action */}
        <button
          onClick={() => onInspect(employee)}
          title="Inspect Profile Details"
          className="p-2 rounded-xl border transition-all duration-200 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:text-[#00E5FF] dark:hover:border-[#00E5FF]/40 light:border-slate-200 light:bg-white light:hover:text-emerald-600 light:hover:border-emerald-200 hover:scale-105"
        >
          <Eye className="h-4 w-4" />
        </button>

        {status !== 'Archived' ? (
          <>
            {/* Edit Action */}
            <button
              onClick={() => onEdit(employee)}
              title="Edit Profile"
              className="p-2 rounded-xl border transition-all duration-200 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:text-[#00E5FF] dark:hover:border-[#00E5FF]/40 light:border-slate-200 light:bg-white light:hover:text-emerald-600 light:hover:border-emerald-200 hover:scale-105"
            >
              <Edit2 className="h-4 w-4" />
            </button>

            {/* Archive Action */}
            <button
              onClick={() => onArchive(employee)}
              title="Soft-Delete/Archive"
              className="p-2 rounded-xl border transition-all duration-200 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:text-red-500 dark:hover:border-red-500/40 light:border-slate-200 light:bg-white light:hover:text-red-600 light:hover:border-red-200 hover:scale-105"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        ) : (
          /* Restore Action */
          <button
            onClick={() => onRestore(id)}
            title="Restore Profile"
            className="p-2 rounded-xl border transition-all duration-200 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:text-emerald-400 dark:hover:border-emerald-400/40 light:border-slate-200 light:bg-white light:hover:text-emerald-600 light:hover:border-emerald-250 hover:scale-105"
          >
            <ArrowLeftRight className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
          </button>
        )}
      </div>

    </div>
  );
}
