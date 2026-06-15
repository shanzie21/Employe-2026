import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const EmployeeContext = createContext();

const SEED_EMPLOYEES = [
  {
    id: 'EMP-1024',
    name: 'Alexander Wright',
    email: 'a.wright@enterprise.com',
    phone: '+1 (555) 019-2834',
    location: 'Austin, TX',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    department: 'Engineering',
    role: 'Lead Systems Architect',
    status: 'Active',
    hireDate: '2023-04-12',
    salary: '145000',
    ssn: '425-68-9012',
    timeline: [
      { id: 't-1', type: 'creation', description: 'Employee file initialized by System Admin', timestamp: '2023-04-12T09:00:00.000Z', admin: 'System Admin' },
      { id: 't-2', type: 'update', description: 'Promoted to Lead Systems Architect', timestamp: '2025-01-10T14:30:00.000Z', admin: 'System Admin' }
    ]
  },
  {
    id: 'EMP-2045',
    name: 'Sarah Jenkins',
    email: 's.jenkins@enterprise.com',
    phone: '+1 (555) 014-9382',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    department: 'Product',
    role: 'Senior Product Manager',
    status: 'Remote',
    hireDate: '2024-01-18',
    salary: '132000',
    ssn: '128-49-3059',
    timeline: [
      { id: 't-3', type: 'creation', description: 'Employee file initialized by System Admin', timestamp: '2024-01-18T10:15:00.000Z', admin: 'System Admin' }
    ]
  },
  {
    id: 'EMP-4091',
    name: 'Devon Miller',
    email: 'd.miller@enterprise.com',
    phone: '+1 (555) 012-4029',
    location: 'New York, NY',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    department: 'Design',
    role: 'UX/UI Designer',
    status: 'Onboarding',
    hireDate: '2026-06-01',
    salary: '95000',
    ssn: '983-20-4821',
    timeline: [
      { id: 't-4', type: 'creation', description: 'Employee file initialized by System Admin', timestamp: '2026-06-01T08:30:00.000Z', admin: 'System Admin' }
    ]
  },
  {
    id: 'EMP-3042',
    name: 'Chloe Zhang',
    email: 'c.zhang@enterprise.com',
    phone: '+1 (555) 017-8823',
    location: 'Seattle, WA',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
    department: 'Growth',
    role: 'Growth Marketing Specialist',
    status: 'On Leave',
    hireDate: '2024-09-05',
    salary: '88000',
    ssn: '304-92-8192',
    timeline: [
      { id: 't-5', type: 'creation', description: 'Employee file initialized by System Admin', timestamp: '2024-09-05T11:00:00.000Z', admin: 'System Admin' }
    ]
  },
  {
    id: 'EMP-5192',
    name: 'Marcus Thompson',
    email: 'm.thompson@enterprise.com',
    phone: '+1 (555) 015-8293',
    location: 'Chicago, IL',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
    department: 'Sales',
    role: 'Enterprise Account Executive',
    status: 'Active',
    hireDate: '2025-02-11',
    salary: '110000',
    ssn: '509-28-1039',
    timeline: [
      { id: 't-6', type: 'creation', description: 'Employee file initialized by System Admin', timestamp: '2025-02-11T13:45:00.000Z', admin: 'System Admin' }
    ]
  },
  {
    id: 'EMP-6019',
    name: 'Nolan Walker',
    email: 'n.walker@enterprise.com',
    phone: '+1 (555) 011-3048',
    location: 'Denver, CO',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    department: 'Operations',
    role: 'Operations Manager',
    status: 'Archived',
    hireDate: '2022-07-22',
    salary: '115000',
    ssn: '409-18-2048',
    timeline: [
      { id: 't-7', type: 'creation', description: 'Employee file initialized by System Admin', timestamp: '2022-07-22T09:30:00.000Z', admin: 'System Admin' },
      { id: 't-8', type: 'update', description: 'Employee archived due to restructuring', timestamp: '2026-05-14T17:00:00.000Z', admin: 'System Admin' }
    ]
  }
];

const SEED_AUDITS = [
  { id: 'log-1', action: 'DATABASE_INITIALIZATION', details: 'Enterprise core records successfully loaded', timestamp: '2026-06-15T08:00:00.000Z', admin: 'System Protocol' },
  { id: 'log-2', action: 'SECURITY_INTEGRITY_CHECK', details: 'Zero-Trust JWT signatures successfully validated', timestamp: '2026-06-15T08:05:00.000Z', admin: 'SecOps Daemon' }
];

export function EmployeeProvider({ children }) {
  const { currentAdmin } = useAuth();
  
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('staffflow_employees');
    return saved ? JSON.parse(saved) : SEED_EMPLOYEES;
  });

  const [audits, setAudits] = useState(() => {
    const saved = localStorage.getItem('staffflow_audits');
    return saved ? JSON.parse(saved) : SEED_AUDITS;
  });

  useEffect(() => {
    localStorage.setItem('staffflow_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('staffflow_audits', JSON.stringify(audits));
  }, [audits]);

  const addAudit = (action, details) => {
    const newAudit = {
      id: `log-${Date.now()}`,
      action,
      details,
      timestamp: new Date().toISOString(),
      admin: currentAdmin ? currentAdmin.name : 'Unauthenticated Session'
    };
    setAudits(prev => [newAudit, ...prev]);
  };

  const registerEmployee = (employeeData) => {
    const adminName = currentAdmin ? currentAdmin.name : 'Admin Session';
    const newEmployee = {
      ...employeeData,
      timeline: [
        {
          id: `t-${Date.now()}`,
          type: 'creation',
          description: `Employee profile registered by ${adminName}`,
          timestamp: new Date().toISOString(),
          admin: adminName
        }
      ]
    };

    setEmployees(prev => [newEmployee, ...prev]);
    addAudit('EMPLOYEE_CREATION', `Registered employee ${newEmployee.name} (${newEmployee.id})`);
    return { success: true };
  };

  const updateEmployee = (id, updatedData) => {
    const adminName = currentAdmin ? currentAdmin.name : 'Admin Session';
    
    setEmployees(prev => prev.map(emp => {
      if (emp.id !== id) return emp;

      // Identify major updates
      const changes = [];
      if (emp.role !== updatedData.role) changes.push(`Role changed: ${emp.role} → ${updatedData.role}`);
      if (emp.status !== updatedData.status) changes.push(`Status updated: ${emp.status} → ${updatedData.status}`);
      if (emp.department !== updatedData.department) changes.push(`Department changed: ${emp.department} → ${updatedData.department}`);
      
      const newTimelineNode = {
        id: `t-${Date.now()}`,
        type: 'update',
        description: changes.length > 0 ? changes.join(', ') : 'Profile information updated',
        timestamp: new Date().toISOString(),
        admin: adminName
      };

      return {
        ...emp,
        ...updatedData,
        timeline: [newTimelineNode, ...emp.timeline]
      };
    }));

    addAudit('EMPLOYEE_UPDATE', `Modified record of ${updatedData.name} (${id})`);
    return { success: true };
  };

  const archiveEmployee = (id) => {
    const adminName = currentAdmin ? currentAdmin.name : 'Admin Session';
    let empName = '';

    setEmployees(prev => prev.map(emp => {
      if (emp.id !== id) return emp;
      empName = emp.name;
      const archiveTimelineNode = {
        id: `t-${Date.now()}`,
        type: 'archive',
        description: `Employee status set to Archived by ${adminName}`,
        timestamp: new Date().toISOString(),
        admin: adminName
      };

      return {
        ...emp,
        status: 'Archived',
        timeline: [archiveTimelineNode, ...emp.timeline]
      };
    }));

    addAudit('EMPLOYEE_ARCHIVE', `Soft-deleted/Archived employee ${empName} (${id})`);
    return { success: true };
  };

  const restoreEmployee = (id) => {
    const adminName = currentAdmin ? currentAdmin.name : 'Admin Session';
    let empName = '';

    setEmployees(prev => prev.map(emp => {
      if (emp.id !== id) return emp;
      empName = emp.name;
      const restoreTimelineNode = {
        id: `t-${Date.now()}`,
        type: 'restore',
        description: `Employee status restored to Active by ${adminName}`,
        timestamp: new Date().toISOString(),
        admin: adminName
      };

      return {
        ...emp,
        status: 'Active',
        timeline: [restoreTimelineNode, ...emp.timeline]
      };
    }));

    addAudit('EMPLOYEE_RESTORE', `Restored employee ${empName} (${id}) to Active status`);
    return { success: true };
  };

  const logUnmaskAction = (employeeId, field) => {
    const adminName = currentAdmin ? currentAdmin.name : 'Admin Session';
    let empName = '';

    setEmployees(prev => prev.map(emp => {
      if (emp.id !== employeeId) return emp;
      empName = emp.name;
      const auditTimelineNode = {
        id: `t-${Date.now()}`,
        type: 'unmask_audit',
        description: `Security access: Unmasked ${field.toUpperCase()} by ${adminName}`,
        timestamp: new Date().toISOString(),
        admin: adminName
      };

      return {
        ...emp,
        timeline: [auditTimelineNode, ...emp.timeline]
      };
    }));

    addAudit('SALARY_UNMASK_AUDIT', `Unmasked ${field.toUpperCase()} for employee ${empName} (${employeeId})`);
  };

  const resetDemoData = () => {
    setEmployees(SEED_EMPLOYEES);
    setAudits(SEED_AUDITS);
    addAudit('SYSTEM_RESET', 'All demo employee and log structures restored to baseline values');
  };

  return (
    <EmployeeContext.Provider value={{
      employees,
      audits,
      registerEmployee,
      updateEmployee,
      archiveEmployee,
      restoreEmployee,
      logUnmaskAction,
      resetDemoData,
      addAudit
    }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployees must be used within an EmployeeProvider');
  }
  return context;
}
