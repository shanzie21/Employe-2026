import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Image, ShieldCheck, Mail, ShieldAlert } from 'lucide-react';

export default function ProfilePage() {
  const { currentAdmin, updateProfile } = useAuth();

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Load profile values on active admin change
  useEffect(() => {
    if (currentAdmin) {
      setName(currentAdmin.name);
      setPassword(currentAdmin.password);
      setAvatar(currentAdmin.avatar);
      setError('');
      setSuccess('');
    }
  }, [currentAdmin]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password.length !== 8) {
      setError('Password must be EXACTLY 8 characters.');
      return;
    }

    const result = updateProfile(name, password, avatar);
    if (result.success) {
      setSuccess('Administrator profile credentials successfully updated.');
    } else {
      setError(result.message);
    }
  };

  if (!currentAdmin) return null;

  return (
    <div className="space-y-6 animate-fade-in p-6 lg:p-8 max-w-2xl mx-auto w-full">
      <div>
        <h2 className="text-3xl font-bold font-heading tracking-tight dark:text-slate-100 light:text-slate-800">
          Admin Profile Settings
        </h2>
        <p className="text-slate-400 text-sm">
          Modify your administrative account signature and security credentials.
        </p>
      </div>

      {/* Main Profile Form Box */}
      <div className="p-6 rounded-2xl border transition-all duration-300
        dark:bg-[#0E1320] dark:border-slate-800/80
        light:bg-white light:border-slate-200 light:shadow-sm">
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Header Preview */}
          <div className="flex items-center gap-4 border-b dark:border-slate-800 pb-5">
            <img
              src={avatar || currentAdmin.avatar}
              alt={currentAdmin.name}
              className="h-16 w-16 rounded-2xl object-cover border-2 dark:border-[#00E5FF]/45 light:border-[#10b981]/45"
            />
            <div>
              <h3 className="text-base font-bold font-heading dark:text-slate-100 light:text-slate-800">
                {currentAdmin.name}
              </h3>
              <p className="text-xs text-slate-400 font-mono flex items-center gap-1.5 mt-0.5">
                <Mail className="h-3 w-3" />
                {currentAdmin.email}
              </p>
            </div>
          </div>

          {/* Feedback alerts */}
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {/* Form Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Full Profile Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="Rachel Green"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] uppercase font-bold text-slate-500">Security Password</label>
                <span className="text-[9px] text-[#00E5FF] font-mono font-bold">EXACTLY 8 CHARACTERS</span>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  required
                  maxLength={8}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-400 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Avatar Image Source URL</label>
              <div className="relative">
                <Image className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 shadow-md flex items-center justify-center gap-1.5
              dark:bg-gradient-to-r dark:from-cyan-400 dark:to-indigo-500 dark:text-slate-950 dark:hover:opacity-90
              light:bg-gradient-to-r light:from-emerald-500 light:to-teal-600 light:text-white light:hover:opacity-90"
          >
            <ShieldCheck className="h-4 w-4" />
            Update Credentials
          </button>
        </form>

      </div>
    </div>
  );
}
