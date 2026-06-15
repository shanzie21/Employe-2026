import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Lock, Mail, User, Layers, Eye, EyeOff, Cpu, Activity, Server, Key } from 'lucide-react';

export default function AuthPage() {
  const { login, registerAdmin } = useAuth();
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('');
  
  // Feedback States
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Simulated metrics for visual showcase panel
  const [cpuUsage, setCpuUsage] = useState(38);
  const [networkLoad, setNetworkLoad] = useState(145);
  const [integrityStatus, setIntegrityStatus] = useState('ACTIVE');
  const [recentLogs, setRecentLogs] = useState([
    'INIT: Security protocol ver 4.8.2 loaded',
    'NET: Checking secure handshakes...',
    'AUTH: Sandbox session active'
  ]);

  useEffect(() => {
    // Animate stats periodically
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(25 + Math.random() * 30));
      setNetworkLoad(Math.floor(120 + Math.random() * 80));
      
      const logOptions = [
        'AUTH: Simulated handshake check verified',
        'SYS: Cryptographic index checked',
        'SEC: Port status scanning clean',
        'DB: Encrypted database session validated',
        'SYS: Running kernel diagnostics - OK'
      ];
      const randomLog = logOptions[Math.floor(Math.random() * logOptions.length)];
      setRecentLogs(prev => [randomLog, prev[0], prev[1]].slice(0, 3));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Pre-validation for password length
    if (password.length !== 8) {
      setError('Constraint Violation: Passwords must be EXACTLY 8 characters.');
      return;
    }

    if (isLoginTab) {
      const result = login(email, password);
      if (!result.success) {
        setError(result.message);
      }
    } else {
      if (!name) {
        setError('Please enter your full name.');
        return;
      }
      const result = registerAdmin(name, email, password, avatar);
      if (result.success) {
        setSuccess('Account provisioned successfully! Switching to sign in...');
        setTimeout(() => {
          setIsLoginTab(true);
          setPassword('');
          setError('');
          setSuccess('');
        }, 1500);
      } else {
        setError(result.message);
      }
    }
  };

  const handleTabChange = (isLogin) => {
    setIsLoginTab(isLogin);
    setError('');
    setSuccess('');
    setPassword('');
  };

  return (
    <div className="min-h-screen flex text-slate-100 font-body select-none">
      
      {/* LEFT PANEL: Diagnostic Showcase */}
      <div className="hidden lg:flex w-1/2 bg-[#05080F] border-r border-slate-900 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Brand header */}
        <div className="flex items-center gap-3 z-10">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#00B8D4] text-white">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-heading tracking-tight leading-none text-white">StaffFlow</h2>
            <span className="text-[10px] uppercase font-semibold tracking-widest text-[#00E5FF]">
              Zero-Trust Architecture
            </span>
          </div>
        </div>

        {/* Visual Diagnostic Panel */}
        <div className="my-auto space-y-8 z-10 w-full max-w-md">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-[#00E5FF]">
              <Shield className="h-3.5 w-3.5" />
              Enterprise Security Console
            </div>
            <h1 className="text-4xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Decentralized Staff Governance & Auditing
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              Verify credentials, track unmask operations, and manage enterprise security access levels from a unified, zero-trust admin gateway.
            </p>
          </div>

          {/* Diagnostic Widget */}
          <div className="p-5 rounded-2xl bg-[#0E1320] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <Cpu className="h-3.5 w-3.5 text-[#00E5FF]" /> SYSTEM CORE HEALTH
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold">
                {integrityStatus}
              </span>
            </div>

            {/* Simulated Live Charts */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold mb-1">
                  <span>CRYPTOGRAPHIC ALGORITHM</span>
                  <span className="text-[#00E5FF]">HS256 (SHA-256)</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-400 to-[#00E5FF] w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold mb-1">
                  <span>SECURE MEMORY ALLOCATION</span>
                  <span className="text-indigo-400">{cpuUsage}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000"
                    style={{ width: `${cpuUsage}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold mb-1">
                  <span>SIMULATED NETWORK BUFFER</span>
                  <span className="text-cyan-400">{networkLoad} kbps</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-cyan-500 transition-all duration-1000"
                    style={{ width: `${(networkLoad / 250) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Diagnostic Logs */}
            <div className="bg-[#090D16] p-3 rounded-lg border border-slate-900 font-mono text-[9px] text-slate-400 space-y-1">
              {recentLogs.map((log, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="text-cyan-500 font-bold">&gt;</span>
                  <span className="truncate">{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-xs text-slate-500 z-10 flex justify-between">
          <span>Active Session JWT Security</span>
          <span>v1.0.0</span>
        </div>
      </div>

      {/* RIGHT PANEL: Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center bg-[#090D16] p-6 sm:p-12 relative">
        {/* Glow effects behind form */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="w-full max-w-md space-y-8 z-10">
          
          {/* Header Mobile Branding */}
          <div className="flex lg:hidden items-center justify-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500 text-white">
              <Layers className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold font-heading text-white">StaffFlow</h2>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold font-heading text-white tracking-tight">
              {isLoginTab ? 'Access Workspace' : 'Provision Admin'}
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              {isLoginTab 
                ? 'Enter your security keys to sign in to StaffFlow' 
                : 'Initialize credentials for a new dashboard administrator'}
            </p>
          </div>

          {/* Form Card */}
          <div className="p-8 rounded-3xl bg-[#0E1320] border border-slate-800 shadow-2xl glass-panel">
            
            {/* Sliding Tabs */}
            <div className="flex p-1 rounded-xl bg-slate-900 mb-8 relative">
              <button
                type="button"
                onClick={() => handleTabChange(true)}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all duration-200 ${
                  isLoginTab 
                    ? 'bg-slate-800 text-[#00E5FF] shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleTabChange(false)}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all duration-200 ${
                  !isLoginTab 
                    ? 'bg-slate-800 text-[#00E5FF] shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Error & Success Feedback alerts */}
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-2">
                <Shield className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <Shield className="h-4 w-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {!isLoginTab && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rachel Adams"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00E5FF] transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Security Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. admin@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00E5FF] transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Administrative Password
                  </label>
                  <span className="text-[10px] text-cyan-400 font-bold font-mono">
                    EXACTLY 8 CHARS
                  </span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    maxLength={8}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-12 text-sm font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00E5FF] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {!isLoginTab && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Avatar URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-4 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00E5FF] transition-all"
                  />
                </div>
              )}

              {/* Seed login reminder */}
              {isLoginTab && (
                <div className="p-3 bg-slate-900/60 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <Key className="h-4 w-4 text-[#00E5FF] shrink-0 mt-0.5" />
                  <div className="text-[10px] text-slate-400">
                    <span className="font-bold text-slate-300">Seed Account Access:</span>
                    <br />
                    Email: <code className="text-[#00E5FF]">admin@enterprise.com</code>
                    <br />
                    Password: <code className="text-[#00E5FF]">admin123</code>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 text-sm font-bold shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 mt-4"
              >
                <Shield className="h-4 w-4" />
                {isLoginTab ? 'Authenticate Session' : 'Provision Key'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
