import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Shield, Lock, Mail, User, Image } from 'lucide-react';

export default function AdminModal({ isOpen, onClose }) {
  const { registerAdmin } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password.length !== 8) {
      setError('Password must be EXACTLY 8 characters.');
      return;
    }

    const result = registerAdmin(name, email, password, avatar);
    if (result.success) {
      setSuccess(`New Administrator "${name}" successfully provisioned.`);
      setTimeout(() => {
        onClose();
        setName('');
        setEmail('');
        setPassword('');
        setAvatar('');
        setError('');
        setSuccess('');
      }, 1500);
    } else {
      setError(result.message);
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
        <div className="px-6 py-4 flex items-center justify-between border-b dark:border-slate-800 light:border-slate-200">
          <h3 className="text-lg font-bold font-heading flex items-center gap-2">
            <Shield className="h-5 w-5 text-cyan-400" />
            Provision Administrator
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
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              {success}
            </div>
          )}

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                required
                placeholder="Jane Cooper"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Security Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                placeholder="j.cooper@enterprise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-[10px] uppercase font-bold text-slate-500">Security Password</label>
              <span className="text-[9px] text-cyan-400 font-mono font-bold">EXACTLY 8 CHARS</span>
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
                className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Avatar Image URL (Optional)</label>
            <div className="relative">
              <Image className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full bg-slate-900/40 dark:bg-slate-900 light:bg-slate-50 border dark:border-slate-800 light:border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 mt-2 shadow-md
              dark:bg-gradient-to-r dark:from-cyan-400 dark:to-indigo-500 dark:text-slate-950 dark:hover:opacity-90
              light:bg-gradient-to-r light:from-emerald-500 light:to-teal-600 light:text-white light:hover:opacity-90"
          >
            Provision Key Account
          </button>
        </form>

      </div>
    </div>
  );
}
