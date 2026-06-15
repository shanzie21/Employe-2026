import React from 'react';
import { useEmployees } from '../context/EmployeeContext';
import { Users, Briefcase, Globe, Moon, Flame, ShieldAlert, Plus, ShieldPlus, ChevronRight } from 'lucide-react';

export default function Dashboard({ onRegisterEmployee, onRegisterAdmin }) {
  const { employees, audits } = useEmployees();

  // Exclude 'Archived' from active statistics
  const activeStaff = employees.filter(emp => emp.status !== 'Archived');
  const totalActive = activeStaff.length;

  const inOfficeCount = activeStaff.filter(emp => emp.status === 'Active').length;
  const remoteCount = activeStaff.filter(emp => emp.status === 'Remote').length;
  const leaveCount = activeStaff.filter(emp => emp.status === 'On Leave').length;
  const onboardingCount = activeStaff.filter(emp => emp.status === 'Onboarding').length;

  // Sector stats calculation
  const sectors = ['Engineering', 'Product', 'Design', 'Sales', 'Operations', 'Growth', 'People'];
  
  const sectorAllocations = sectors.map(sector => {
    const count = activeStaff.filter(emp => emp.department === sector).length;
    const percentage = totalActive > 0 ? Math.round((count / totalActive) * 100) : 0;
    return { name: sector, count, percentage };
  });

  // KPI items array
  const kpis = [
    { label: 'Active Personnel', count: totalActive, icon: Users, color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5' },
    { label: 'In-Office Core', count: inOfficeCount, icon: Briefcase, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' },
    { label: 'Remote Protocol', count: remoteCount, icon: Globe, color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5' },
    { label: 'On Leave Mode', count: leaveCount, icon: Moon, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5' },
    { label: 'Onboarding System', count: onboardingCount, icon: Flame, color: 'text-pink-400 border-pink-500/20 bg-pink-500/5' },
  ];

  return (
    <div className="space-y-6 animate-fade-in p-6 lg:p-8 max-w-7xl mx-auto w-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold font-heading tracking-tight dark:text-slate-100 light:text-slate-800">
            System Dashboard
          </h2>
          <p className="text-slate-400 text-sm">
            Real-time operations status, directory audit, and access management.
          </p>
        </div>
        
        {/* Quick actions CTAs */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onRegisterAdmin}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all duration-200
              dark:bg-slate-900 dark:border-slate-800 dark:text-[#00E5FF] dark:hover:bg-slate-800
              light:bg-white light:border-slate-200 light:text-[#059669] light:hover:bg-slate-50"
          >
            <ShieldPlus className="h-4 w-4" />
            Provision Admin
          </button>
          
          <button
            onClick={onRegisterEmployee}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 shadow-md
              dark:bg-gradient-to-r dark:from-cyan-400 dark:to-[#00B8D4] dark:text-slate-950 dark:hover:opacity-90 dark:shadow-cyan-500/10
              light:bg-gradient-to-r light:from-emerald-500 light:to-teal-600 light:text-white light:hover:opacity-90 light:shadow-emerald-500/10"
          >
            <Plus className="h-4 w-4" />
            Register Employee
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className={`p-5 rounded-2xl border flex flex-col justify-between transition-all duration-300 relative overflow-hidden group hover:-translate-y-1
                dark:bg-[#0E1320] dark:border-slate-800/80
                light:bg-white light:border-slate-200/80 light:shadow-sm`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </span>
                <div className={`p-2 rounded-xl border ${kpi.color}`}>
                  <Icon className="h-4 w-4 shrink-0" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-3xl font-bold font-heading dark:text-white light:text-slate-800">
                  {kpi.count}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout: Allocation & Security Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Department Allocations (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl border transition-all duration-300
          dark:bg-[#0E1320] dark:border-slate-800/80
          light:bg-white light:border-slate-200/80 light:shadow-sm">
          <h3 className="text-lg font-bold font-heading mb-4 dark:text-slate-100 light:text-slate-800">
            Enterprise Sector Ratios
          </h3>
          <div className="space-y-4">
            {sectorAllocations.map((sector, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    {sector.name}
                  </span>
                  <div className="flex gap-2">
                    <span className="font-bold dark:text-slate-200 light:text-slate-700">
                      {sector.count} {sector.count === 1 ? 'staff' : 'staffs'}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500 font-semibold font-mono">
                      ({sector.percentage}%)
                    </span>
                  </div>
                </div>
                {/* Custom bar chart */}
                <div className="h-2.5 w-full rounded-full dark:bg-slate-900 light:bg-slate-100 overflow-hidden relative border dark:border-slate-800/20 light:border-slate-200/50">
                  <div
                    className="h-full rounded-full transition-all duration-500
                      dark:bg-gradient-to-r dark:from-cyan-400 dark:to-cyan-500
                      light:bg-gradient-to-r light:from-emerald-400 light:to-emerald-500"
                    style={{ width: `${sector.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Security Auditing Feed (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl border flex flex-col transition-all duration-300
          dark:bg-[#0E1320] dark:border-slate-800/80
          light:bg-white light:border-slate-200/80 light:shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold font-heading dark:text-slate-100 light:text-slate-800">
              Security Operations Feed
            </h3>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-500 dark:text-red-400 flex items-center gap-1">
              <ShieldAlert className="h-3 w-3" /> Live Audit
            </span>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[360px] pr-2 space-y-3">
            {audits.map((log) => {
              // Format log action string nicely
              const isMaskAudit = log.action.includes('UNMASK');
              const isSystemReset = log.action.includes('RESET') || log.action.includes('INITIALIZATION');
              const isArchive = log.action.includes('ARCHIVE');
              const isCreation = log.action.includes('CREATION');

              let actionBadgeColor = 'dark:text-cyan-400 dark:bg-cyan-500/10 dark:border-cyan-500/20 light:text-indigo-600 light:bg-indigo-50 light:border-indigo-100';
              if (isMaskAudit) actionBadgeColor = 'dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/20 light:text-amber-600 light:bg-amber-50 light:border-amber-100';
              if (isSystemReset) actionBadgeColor = 'dark:text-purple-400 dark:bg-purple-500/10 dark:border-purple-500/20 light:text-purple-600 light:bg-purple-50 light:border-purple-100';
              if (isArchive) actionBadgeColor = 'dark:text-red-400 dark:bg-red-500/10 dark:border-red-500/20 light:text-red-600 light:bg-red-50 light:border-red-100';
              if (isCreation) actionBadgeColor = 'dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/20 light:text-emerald-600 light:bg-emerald-50 light:border-emerald-100';

              return (
                <div
                  key={log.id}
                  className="p-3 rounded-xl border flex flex-col gap-1 transition-all duration-200 hover:border-slate-700/50 dark:bg-[#090D16]/40 light:bg-slate-50 dark:border-slate-900 light:border-slate-100"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className={`px-2 py-0.5 rounded-md border font-semibold ${actionBadgeColor}`}>
                      {log.action}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500 font-semibold font-mono">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-300 font-medium">
                    {log.details}
                  </p>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 mt-1 border-t dark:border-slate-900/60 light:border-slate-200/40 pt-1">
                    <span className="truncate">Admin: <span className="font-semibold dark:text-slate-400 light:text-slate-600">{log.admin}</span></span>
                    <span className="font-mono text-[9px]">{new Date(log.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
              );
            })}

            {audits.length === 0 && (
              <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-xs">
                No active audit records found.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
