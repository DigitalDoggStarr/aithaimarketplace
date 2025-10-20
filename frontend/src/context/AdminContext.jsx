import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      setIsAuthenticated(true);
      // Optionally verify token with backend
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    try {
      // For now, simple admin check
      // In production, this should verify against backend
      if (email === 'admin@aithaimarket.xyz' && password === 'admin123') {
        const token = 'admin-token-' + Date.now();
        localStorage.setItem('admin_token', token);
        setIsAuthenticated(true);
        setAdminUser({ email, role: 'admin' });
        return { success: true };
      } else {
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setIsAuthenticated(false);
    setAdminUser(null);
  };

  return (
    <AdminContext.Provider value={{ 
      isAuthenticated, 
      adminUser, 
      loading, 
      login, 
      logout 
    }}>
      {children}
    </AdminContext.Provider>
  );
};
