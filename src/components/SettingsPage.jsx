import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useEmployees } from '../context/EmployeeContext';
import { Shield, Key, Database, RefreshCw, Cpu, Activity, ShieldAlert, Code } from 'lucide-react';

export default function SettingsPage() {
  const { jwtToken, jwtSecret, setJwtSecret, decodedPayload, resetAdmins } = useAuth();
  const { employees, audits, resetDemoData, addAudit } = useEmployees();

  const handleSystemWipe = () => {
    if (confirm('CRITICAL: This will wipe all employees, audit logs, and custom administrator credentials from local storage, returning the system to factory seed default values. Proceed?')) {
      resetAdmins();
      resetDemoData();
      alert('System wipe complete. Session terminated.');
      window.location.reload();
    }
  };

  const handleKeyChange = (e) => {
    setJwtSecret(e.target.value);
    addAudit('JWT_SECRET_MODIFIED', 'Simulated cryptographic encryption key updated');
  };

  // Split JWT parts
  const jwtParts = jwtToken ? jwtToken.split('.') : ['', '', ''];
  const headerPreview = JSON.stringify({ alg: 'HS256', typ: 'JWT' }, null, 2);
  const payloadPreview = decodedPayload ? JSON.stringify(decodedPayload, null, 2) : '{}';

  return (
    <div className="space-y-6 animate-fade-in p-6 lg:p-8 max-w-5xl mx-auto w-full font-body select-none">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold font-heading tracking-tight dark:text-slate-100 light:text-slate-800">
          System Diagnostics & Settings
        </h2>
        <p className="text-slate-400 text-sm">
          Simulated cryptographic operations, database statistics, and system reset controls.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Diagnostic Panel: JWT Operations (8 cols) */}
        <div className="lg:col-span-8 p-6 rounded-2xl border space-y-6 transition-all duration-300
          dark:bg-[#0E1320] dark:border-slate-800/80
          light:bg-white light:border-slate-200 light:shadow-sm">
          
          <div className="flex items-center justify-between border-b dark:border-slate-800 pb-3">
            <h3 className="text-base font-bold font-heading flex items-center gap-2 dark:text-slate-100 light:text-slate-800">
              <Key className="h-4.5 w-4.5 text-cyan-400" />
              Cryptographic JWT Simulation Ledger
            </h3>
            <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[#00E5FF]">
              HS256 Active
            </span>
          </div>

          {/* Secret Key Modification */}
          <div className="space-y-2 text-xs">
            <label className="block font-bold text-slate-500 uppercase">Simulated HS256 Secret Encryption Key</label>
            <input
              type="text"
              value={jwtSecret}
              onChange={handleKeyChange}
              className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl px-3.5 py-2 font-mono text-xs focus:outline-none focus:border-cyan-400
                dark:text-slate-100 light:text-slate-800"
            />
            <p className="text-[10px] text-slate-500">
              Changing this key will automatically trigger a JWT re-signing and log it in the audit feed.
            </p>
          </div>

          {/* Token String Showcase */}
          <div className="space-y-2 text-xs">
            <span className="block font-bold text-slate-500 uppercase">Active Simulated Client JWT Token</span>
            <div className="p-3 bg-slate-900 border dark:border-slate-800 rounded-xl font-mono text-[10px] break-all select-all leading-normal">
              <span className="text-red-400">{jwtParts[0]}</span>
              <span className="text-slate-400">.</span>
              <span className="text-cyan-400">{jwtParts[1]}</span>
              <span className="text-slate-400">.</span>
              <span className="text-[#00E5FF]/70">{jwtParts[2]}</span>
            </div>
            <div className="flex gap-4 text-[9px] text-slate-500 font-semibold uppercase">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-400 inline-block" /> Header</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-cyan-400 inline-block" /> Payload</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-cyan-300 inline-block" /> Signature</span>
            </div>
          </div>

          {/* Decoded Structures */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <span className="font-bold text-slate-500 uppercase flex items-center gap-1">
                <Code className="h-3.5 w-3.5" /> Header JSON
              </span>
              <pre className="p-3 bg-slate-900/60 dark:bg-slate-900/90 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl font-mono text-[9px] leading-relaxed dark:text-red-400 light:text-red-700">
                {headerPreview}
              </pre>
            </div>
            <div className="space-y-2">
              <span className="font-bold text-slate-500 uppercase flex items-center gap-1">
                <Code className="h-3.5 w-3.5" /> Payload Claims
              </span>
              <pre className="p-3 bg-slate-900/60 dark:bg-slate-900/90 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl font-mono text-[9px] leading-relaxed dark:text-cyan-400 light:text-cyan-700">
                {payloadPreview}
              </pre>
            </div>
          </div>

        </div>

        {/* Database statistics and Wipe Controls (4 cols) */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          
          {/* Databases metrics */}
          <div className="p-6 rounded-2xl border space-y-4 flex-1 transition-all duration-300
            dark:bg-[#0E1320] dark:border-slate-800/80
            light:bg-white light:border-slate-200 light:shadow-sm">
            
            <div className="flex items-center gap-2 border-b dark:border-slate-800 pb-3">
              <Database className="h-4.5 w-4.5 text-indigo-400" />
              <h3 className="text-base font-bold font-heading dark:text-slate-100 light:text-slate-800">
                Database Stats
              </h3>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b dark:border-slate-900/60 light:border-slate-100">
                <span className="text-slate-400 font-semibold">Employees Registered</span>
                <span className="font-mono font-bold text-slate-250 dark:text-slate-100 light:text-slate-800">
                  {employees.length} records
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b dark:border-slate-900/60 light:border-slate-100">
                <span className="text-slate-400 font-semibold">Active Operations</span>
                <span className="font-mono font-bold text-slate-250 dark:text-slate-100 light:text-slate-800">
                  {employees.filter(e => e.status !== 'Archived').length} records
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5 border-b dark:border-slate-900/60 light:border-slate-100">
                <span className="text-slate-400 font-semibold">Archived Files</span>
                <span className="font-mono font-bold text-slate-250 dark:text-slate-100 light:text-slate-800">
                  {employees.filter(e => e.status === 'Archived').length} records
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5">
                <span className="text-slate-400 font-semibold">Security Audit Rows</span>
                <span className="font-mono font-bold text-slate-250 dark:text-slate-100 light:text-slate-800">
                  {audits.length} entries
                </span>
              </div>
            </div>

          </div>

          {/* WIPE SYSTEM */}
          <div className="p-6 rounded-2xl border space-y-4 transition-all duration-300
            dark:bg-[#0E1320] dark:border-slate-800/80
            light:bg-white light:border-slate-200 light:shadow-sm">
            
            <div className="flex items-center gap-2 border-b dark:border-slate-800 pb-3 text-red-500">
              <ShieldAlert className="h-4.5 w-4.5" />
              <h3 className="text-base font-bold font-heading">
                Destructive Controls
              </h3>
            </div>

            <p className="text-[10px] text-slate-400 leading-normal">
              Perform a factory data clear. This will erase all mock database additions and reset credentials to default seeds.
            </p>

            <button
              onClick={handleSystemWipe}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-red-500 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 transition-all duration-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Wipe Database Ledger
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
