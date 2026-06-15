import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const base64UrlEncode = (obj) => {
  const str = JSON.stringify(obj);
  try {
    return btoa(unescape(encodeURIComponent(str)))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  } catch (e) {
    return 'encodedString';
  }
};

const simulateJWT = (payload, secretKey) => {
  const header = { alg: 'HS256', typ: 'JWT' };
  const signature = 'sf_' + btoa(secretKey + JSON.stringify(payload)).substring(0, 16).replace(/=/g, '');
  return `${base64UrlEncode(header)}.${base64UrlEncode(payload)}.${signature}`;
};

const DEFAULT_ADMIN = {
  id: 'ADM-001',
  name: 'System Admin',
  email: 'admin@enterprise.com',
  password: 'admin123', // Exactly 8 characters
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
  role: 'Enterprise Administrator',
  createdAt: new Date().toISOString()
};

export function AuthProvider({ children }) {
  const [admins, setAdmins] = useState(() => {
    const saved = localStorage.getItem('staffflow_admins');
    return saved ? JSON.parse(saved) : [DEFAULT_ADMIN];
  });

  const [currentAdmin, setCurrentAdmin] = useState(() => {
    const saved = localStorage.getItem('staffflow_current_admin');
    return saved ? JSON.parse(saved) : null;
  });

  const [jwtToken, setJwtToken] = useState(() => {
    return localStorage.getItem('staffflow_jwt_token') || null;
  });

  const [jwtSecret, setJwtSecret] = useState('StaffFlow_Super_Secret_Key_2026_Zero_Trust_Protocol');

  useEffect(() => {
    localStorage.setItem('staffflow_admins', JSON.stringify(admins));
  }, [admins]);

  useEffect(() => {
    if (currentAdmin) {
      localStorage.setItem('staffflow_current_admin', JSON.stringify(currentAdmin));
    } else {
      localStorage.removeItem('staffflow_current_admin');
    }
  }, [currentAdmin]);

  useEffect(() => {
    if (jwtToken) {
      localStorage.setItem('staffflow_jwt_token', jwtToken);
    } else {
      localStorage.removeItem('staffflow_jwt_token');
    }
  }, [jwtToken]);

  const login = (email, password) => {
    if (password.length !== 8) {
      return { success: false, message: 'Password must be EXACTLY 8 characters.' };
    }

    const admin = admins.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (!admin || admin.password !== password) {
      return { success: false, message: 'Invalid credentials.' };
    }

    // Generate JWT
    const payload = {
      sub: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24 hours
    };
    const token = simulateJWT(payload, jwtSecret);

    setCurrentAdmin(admin);
    setJwtToken(token);
    return { success: true };
  };

  const registerAdmin = (name, email, password, avatar) => {
    if (password.length !== 8) {
      return { success: false, message: 'Password must be EXACTLY 8 characters.' };
    }

    const exists = admins.some(a => a.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Administrator email already registered.' };
    }

    const newAdmin = {
      id: `ADM-${Math.floor(100 + Math.random() * 900)}`,
      name,
      email,
      password,
      avatar: avatar || `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&q=80&w=150`,
      role: 'Enterprise Administrator',
      createdAt: new Date().toISOString()
    };

    setAdmins(prev => [...prev, newAdmin]);
    return { success: true, admin: newAdmin };
  };

  const logout = () => {
    setCurrentAdmin(null);
    setJwtToken(null);
  };

  const updateProfile = (name, password, avatar) => {
    if (password.length !== 8) {
      return { success: false, message: 'Password must be EXACTLY 8 characters.' };
    }

    if (!currentAdmin) return { success: false, message: 'No active session.' };

    const updatedAdmin = { ...currentAdmin, name, password, avatar };
    setAdmins(prev => prev.map(a => a.id === currentAdmin.id ? updatedAdmin : a));
    setCurrentAdmin(updatedAdmin);

    // Regenerate JWT
    const payload = {
      sub: updatedAdmin.id,
      name: updatedAdmin.name,
      email: updatedAdmin.email,
      role: updatedAdmin.role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24)
    };
    const token = simulateJWT(payload, jwtSecret);
    setJwtToken(token);

    return { success: true };
  };

  const resetAdmins = () => {
    setAdmins([DEFAULT_ADMIN]);
    setCurrentAdmin(null);
    setJwtToken(null);
  };

  const decodeJwtPayload = () => {
    if (!jwtToken) return null;
    const parts = jwtToken.split('.');
    if (parts.length < 2) return null;
    try {
      const decoded = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decoded);
    } catch (e) {
      return null;
    }
  };

  return (
    <AuthContext.Provider value={{
      admins,
      currentAdmin,
      jwtToken,
      jwtSecret,
      setJwtSecret,
      isAuthenticated: !!currentAdmin,
      login,
      registerAdmin,
      logout,
      updateProfile,
      resetAdmins,
      decodedPayload: decodeJwtPayload()
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
