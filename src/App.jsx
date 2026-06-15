import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { EmployeeProvider, useEmployees } from './context/EmployeeContext';

// Components
import Sidebar from './components/Sidebar';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import Directory from './components/Directory';
import ProfilePage from './components/ProfilePage';
import SettingsPage from './components/SettingsPage';

// Modals & Panels
import EmployeeModal from './components/EmployeeModal';
import AdminModal from './components/AdminModal';
import ArchiveModal from './components/ArchiveModal';
import EmployeeDetailDrawer from './components/EmployeeDetailDrawer';

function MainAppShell() {
  const { isAuthenticated } = useAuth();
  const { theme } = useTheme();
  const { archiveEmployee } = useEmployees();

  // Tab State: 'dashboard' | 'directory' | 'profile' | 'settings'
  const [currentTab, setCurrentTab] = useState('dashboard');

  // Modal States
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState(null);

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const [isArchiveModalOpen, setIsArchiveModalOpen] = useState(false);
  const [employeeToArchive, setEmployeeToArchive] = useState(null);

  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Auth Guard
  if (!isAuthenticated) {
    return <AuthPage />;
  }

  // Event handlers
  const handleRegisterEmployeeClick = () => {
    setEmployeeToEdit(null);
    setIsEmployeeModalOpen(true);
  };

  const handleEditEmployeeClick = (employee) => {
    setEmployeeToEdit(employee);
    setIsEmployeeModalOpen(true);
  };

  const handleArchiveEmployeeClick = (employee) => {
    setEmployeeToArchive(employee);
    setIsArchiveModalOpen(true);
  };

  const handleViewDetailsClick = (employee) => {
    setSelectedEmployee(employee);
    setIsDetailDrawerOpen(true);
  };

  const handleConfirmArchive = (employeeId) => {
    archiveEmployee(employeeId);
    if (selectedEmployee && selectedEmployee.id === employeeId) {
      setIsDetailDrawerOpen(false);
    }
  };

  return (
    <div className={`flex h-screen w-screen overflow-hidden font-body transition-colors duration-250 ${
      theme === 'dark' ? 'bg-[#090D16] text-slate-100' : 'bg-[#f8fafc] text-slate-800'
    }`}>
      {/* Sidebar navigation */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main content drawer */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Render Tab Contents */}
        {currentTab === 'dashboard' && (
          <Dashboard
            onRegisterEmployee={handleRegisterEmployeeClick}
            onRegisterAdmin={() => setIsAdminModalOpen(true)}
          />
        )}

        {currentTab === 'directory' && (
          <Directory
            onViewDetails={handleViewDetailsClick}
            onEditEmployee={handleEditEmployeeClick}
            onArchiveEmployee={handleArchiveEmployeeClick}
            onRegisterEmployee={handleRegisterEmployeeClick}
          />
        )}

        {currentTab === 'profile' && <ProfilePage />}

        {currentTab === 'settings' && <SettingsPage />}

      </main>

      {/* Employee Register/Edit Wizard Modal */}
      <EmployeeModal
        isOpen={isEmployeeModalOpen}
        onClose={() => {
          setIsEmployeeModalOpen(false);
          setEmployeeToEdit(null);
        }}
        employeeToEdit={employeeToEdit}
      />

      {/* Admin Register/Provision Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />

      {/* Archive safety match confirmation Modal */}
      <ArchiveModal
        isOpen={isArchiveModalOpen}
        onClose={() => {
          setIsArchiveModalOpen(false);
          setEmployeeToArchive(null);
        }}
        employeeToArchive={employeeToArchive}
        onConfirm={handleConfirmArchive}
      />

      {/* Employee Detail Slide-Over Drawer */}
      <EmployeeDetailDrawer
        employee={selectedEmployee}
        isOpen={isDetailDrawerOpen}
        onClose={() => {
          setIsDetailDrawerOpen(false);
          setSelectedEmployee(null);
        }}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <EmployeeProvider>
          <MainAppShell />
        </EmployeeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

