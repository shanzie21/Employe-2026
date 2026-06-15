import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useEmployees } from '../context/EmployeeContext';
import { Layers, LayoutDashboard, Users, User, Settings, LogOut, Sun, Moon, RefreshCw } from 'lucide-react';

export default function Sidebar({ currentTab, setCurrentTab }) {
  const { currentAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { resetDemoData } = useEmployees();

  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'directory', name: 'Employee Directory', icon: Users },
    { id: 'profile', name: 'Admin Profile', icon: User },
    { id: 'settings', name: 'System Settings', icon: Settings },
  ];

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all employee records and logs? This will wipe recent local storage changes.')) {
      resetDemoData();
      alert('Demo data has been reset to baseline.');
    }
  };

  return (
    <aside className="w-64 h-screen flex flex-col justify-between border-r shrink-0 transition-all duration-300
      dark:bg-[#0E1320] dark:border-slate-800 dark:text-slate-100
      light:bg-white light:border-slate-200 light:text-slate-800">
      
      {/* Top Section: Branding */}
      <div>
        <div className="p-6 flex items-center gap-3 border-b dark:border-slate-800 light:border-slate-200">
          <div className="p-2 rounded-lg bg-gradient-to-tr from-[#00E5FF] to-[#00B8D4] text-white">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-heading tracking-tight leading-none">StaffFlow</h1>
            <span className="text-[10px] uppercase font-semibold tracking-widest text-[#00E5FF] dark:text-[#00E5FF] light:text-[#059669]">
              Secure Core
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'dark:bg-cyan-500/10 dark:text-[#00E5FF] light:bg-emerald-50 light:text-[#059669]'
                    : 'dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/50 light:text-slate-600 light:hover:text-slate-900 light:hover:bg-slate-100'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/4 bottom-1/4 w-1 rounded-r-md dark:bg-[#00E5FF] light:bg-[#10b981]" />
                )}
                <Icon className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                  isActive
                    ? 'dark:text-[#00E5FF] light:text-[#059669]'
                    : 'dark:text-slate-500 light:text-slate-400'
                }`} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Theme, Reset, Admin Card */}
      <div className="p-4 border-t dark:border-slate-800 light:border-slate-200 space-y-4">
        
        {/* Sign Out Session */}
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-red-500 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 transition-all duration-200"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out Session
        </button>

        {/* Theme and Reset Buttons */}
        <div className="grid grid-cols-2 gap-2">
          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-all duration-250
              dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800
              light:border-slate-200 light:bg-slate-50 light:text-slate-600 light:hover:bg-slate-100"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="sr-only">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-500" />
                <span className="sr-only">Dark</span>
              </>
            )}
            <span className="capitalize text-[10px] font-semibold">{theme}</span>
          </button>

          {/* Reset Demo Data */}
          <button
            onClick={handleReset}
            title="Reset Database to Defaults"
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all duration-200
              dark:border-slate-800 dark:bg-slate-900 dark:text-red-400 dark:hover:bg-red-950/20 dark:hover:border-red-900/50
              light:border-slate-200 light:bg-slate-50 light:text-red-600 light:hover:bg-red-50 light:hover:border-red-200"
          >
            <RefreshCw className="h-3 w-3 shrink-0" />
            <span className="text-[10px] font-semibold">Reset</span>
          </button>
        </div>

        {/* Active Administrator Card */}
        {currentAdmin && (
          <div className="flex items-center gap-3 p-3 rounded-xl border transition-all duration-250
            dark:bg-[#090D16]/50 dark:border-slate-800/80
            light:bg-slate-50 light:border-slate-150">
            <img
              src={currentAdmin.avatar}
              alt={currentAdmin.name}
              className="h-9 w-9 rounded-full object-cover border-2 dark:border-[#00E5FF]/30 light:border-[#10b981]/30 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold truncate dark:text-slate-100 light:text-slate-800">
                {currentAdmin.name}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate font-medium">
                {currentAdmin.role}
              </p>
            </div>
          </div>
        )}

      </div>
    </aside>
  );
}
