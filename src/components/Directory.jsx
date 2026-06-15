import React, { useState } from 'react';
import { useEmployees } from '../context/EmployeeContext';
import { Search, Grid, List, ArrowUpDown, ChevronDown, Check, UserPlus, Eye, Edit2, Trash2, ShieldAlert } from 'lucide-react';
import EmployeeCard from './EmployeeCard';

export default function Directory({ onViewDetails, onEditEmployee, onArchiveEmployee, onRegisterEmployee }) {
  const { employees, restoreEmployee } = useEmployees();
  
  // Toolbar State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  
  // Sorting State
  const [sortField, setSortField] = useState('id'); // 'id' | 'name' | 'hireDate'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'

  const departments = ['Engineering', 'Product', 'Design', 'Sales', 'Operations', 'Growth', 'People'];
  const statuses = ['Active', 'Remote', 'On Leave', 'Onboarding', 'Archived'];

  // Toggle Sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Filter & Search Employees
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = 
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesDept = selectedDept === 'All' || emp.department === selectedDept;
    const matchesStatus = selectedStatus === 'All' || emp.status === selectedStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  // Sort Employees
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    let comparison = 0;
    if (sortField === 'id') {
      comparison = a.id.localeCompare(b.id, undefined, { numeric: true });
    } else if (sortField === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else if (sortField === 'hireDate') {
      comparison = new Date(a.hireDate) - new Date(b.hireDate);
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  // Helper for Status Pill Classes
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
    <div className="space-y-6 animate-fade-in p-6 lg:p-8 max-w-7xl mx-auto w-full">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold font-heading tracking-tight dark:text-slate-100 light:text-slate-800">
            Employee Directory
          </h2>
          <p className="text-slate-400 text-sm">
            Search, sort, filter, and inspect enterprise staff profiles.
          </p>
        </div>
        
        <button
          onClick={onRegisterEmployee}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 shadow-md
            dark:bg-gradient-to-r dark:from-cyan-400 dark:to-[#00B8D4] dark:text-slate-950 dark:hover:opacity-90 dark:shadow-cyan-500/10
            light:bg-gradient-to-r light:from-emerald-500 light:to-teal-600 light:text-white light:hover:opacity-90 light:shadow-emerald-500/10"
        >
          <UserPlus className="h-4 w-4" />
          Register New Employee
        </button>
      </div>

      {/* TOOLBAR CONTROLS */}
      <div className="p-4 rounded-2xl border flex flex-col md:flex-row justify-between gap-4 transition-all duration-300
        dark:bg-[#0E1320] dark:border-slate-800/80
        light:bg-white light:border-slate-200 light:shadow-sm">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by ID, name, role, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl text-xs border focus:outline-none transition-all duration-200
              dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100 dark:focus:border-cyan-400
              light:bg-slate-50 light:border-slate-200 light:text-slate-800 light:focus:border-emerald-500"
          />
        </div>

        {/* Filters & Toggles */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Department Filter */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 mr-1 hidden sm:inline">
              Sector:
            </span>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs border focus:outline-none transition-all duration-200 cursor-pointer
                dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100 dark:focus:border-cyan-400
                light:bg-slate-50 light:border-slate-200 light:text-slate-800 light:focus:border-emerald-500"
            >
              <option value="All">All Sectors</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 mr-1 hidden sm:inline">
              Status:
            </span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs border focus:outline-none transition-all duration-200 cursor-pointer
                dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100 dark:focus:border-cyan-400
                light:bg-slate-50 light:border-slate-200 light:text-slate-800 light:focus:border-emerald-500"
            >
              <option value="All">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-900 p-0.5 border dark:border-slate-800 light:border-slate-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-800 shadow-sm text-cyan-500 dark:text-[#00E5FF] light:text-emerald-600'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-800 shadow-sm text-cyan-500 dark:text-[#00E5FF] light:text-emerald-600'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>

      {/* RESULTS GRID / TABLE */}
      {sortedEmployees.length === 0 ? (
        <div className="text-center py-20 rounded-2xl border border-dashed dark:border-slate-800 light:border-slate-200">
          <p className="text-slate-400 text-sm">No employees match your search or filter configuration.</p>
        </div>
      ) : viewMode === 'grid' ? (
        
        /* Grid View Mode */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedEmployees.map(emp => (
            <EmployeeCard
              key={emp.id}
              employee={emp}
              onInspect={onViewDetails}
              onEdit={onEditEmployee}
              onArchive={onArchiveEmployee}
              onRestore={restoreEmployee}
            />
          ))}
        </div>
      ) : (
        
        /* Compact Table List View Mode */
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800
          dark:bg-[#0E1320] light:bg-white light:shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b dark:border-slate-800 light:border-slate-200 dark:bg-slate-900/60 light:bg-slate-50 text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                <th onClick={() => handleSort('id')} className="py-4 px-5 cursor-pointer hover:text-slate-800 dark:hover:text-white select-none">
                  <div className="flex items-center gap-1.5">
                    ID
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th onClick={() => handleSort('name')} className="py-4 px-5 cursor-pointer hover:text-slate-800 dark:hover:text-white select-none">
                  <div className="flex items-center gap-1.5">
                    Employee
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-4 px-5">Department & Role</th>
                <th className="py-4 px-5">Status</th>
                <th onClick={() => handleSort('hireDate')} className="py-4 px-5 cursor-pointer hover:text-slate-800 dark:hover:text-white select-none">
                  <div className="flex items-center gap-1.5">
                    Date Joined
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-800 light:divide-slate-200 text-xs font-medium text-slate-500 dark:text-slate-300">
              {sortedEmployees.map(emp => (
                <tr
                  key={emp.id}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all duration-150"
                >
                  <td className="py-3 px-5 font-mono text-[11px] text-[#00E5FF] dark:text-[#00E5FF] light:text-[#059669]">
                    {emp.id}
                  </td>
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="h-8 w-8 rounded-full object-cover border dark:border-slate-800 light:border-slate-200 shrink-0"
                      />
                      <div>
                        <p className="font-bold dark:text-slate-100 light:text-slate-800">{emp.name}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">{emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-5">
                    <p className="dark:text-slate-250 light:text-slate-700">{emp.role}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase">{emp.department}</p>
                  </td>
                  <td className="py-3 px-5">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-bold ${getStatusPillClass(emp.status)}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        emp.status === 'Active' ? 'bg-emerald-400' :
                        emp.status === 'Remote' ? 'bg-cyan-400' :
                        emp.status === 'On Leave' ? 'bg-amber-400' :
                        emp.status === 'Onboarding' ? 'bg-pink-400' : 'bg-red-400'
                      }`} />
                      {emp.status}
                    </span>
                  </td>
                  <td className="py-3 px-5 font-mono text-[11px]">
                    {new Date(emp.hireDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </td>
                  <td className="py-3 px-5 text-right">
                    <div className="flex justify-end gap-1.5">
                      <button
                        onClick={() => onViewDetails(emp)}
                        title="Inspect Profile"
                        className="p-1.5 rounded-lg border dark:border-slate-800 dark:hover:bg-slate-800 light:border-slate-200 light:hover:bg-slate-100 text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-all"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      
                      {emp.status !== 'Archived' ? (
                        <>
                          <button
                            onClick={() => onEditEmployee(emp)}
                            title="Edit Profile"
                            className="p-1.5 rounded-lg border dark:border-slate-800 dark:hover:bg-slate-800 light:border-slate-200 light:hover:bg-slate-100 text-slate-400 hover:text-cyan-500 dark:hover:text-[#00E5FF] transition-all"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => onArchiveEmployee(emp)}
                            title="Archive Profile"
                            className="p-1.5 rounded-lg border dark:border-slate-800 dark:hover:bg-red-950/20 light:border-slate-200 light:hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => restoreEmployee(emp.id)}
                          title="Restore Record"
                          className="px-2 py-1 rounded-lg border text-[10px] font-bold border-emerald-500/20 text-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-950/20 light:hover:bg-emerald-50 transition-all"
                        >
                          Restore
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
