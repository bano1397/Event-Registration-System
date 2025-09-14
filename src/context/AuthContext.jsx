// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChange, getCurrentUser } from '../services/authService';

const AuthContext = createContext();

// Hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Listen to authentication state changes
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
      
      // Check if user is admin
      if (user) {
        const adminEmails = ['admin@example.com']; // Add your admin emails
        setIsAdmin(adminEmails.includes(user.email));
      } else {
        setIsAdmin(false);
      }
      
      setLoading(false);
      setInitialized(true);
    });

    return unsubscribe;
  }, []);

  // Check if user is authenticated
  const isAuthenticated = () => {
    return user !== null;
  };

  // Check if current user is admin
  const isUserAdmin = () => {
    return isAdmin;
  };

  // Get current user info
  const getCurrentUserInfo = () => {
    return {
      user,
      isAdmin,
      isAuthenticated: isAuthenticated()
    };
  };

  const value = {
    user,
    isAdmin,
    loading,
    initialized,
    isAuthenticated,
    isUserAdmin,
    getCurrentUserInfo
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};