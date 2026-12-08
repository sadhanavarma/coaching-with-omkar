import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  subscribeToAuthChanges,
  logoutAdmin,
  isAuthorizedAdminEmail,
} from '../firebase/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((user) => {
      if (user && isAuthorizedAdminEmail(user.email)) {
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    const result = await logoutAdmin();
    setCurrentUser(null);
    return result;
  };

  const value = {
    currentUser,
    isAuthenticated: Boolean(currentUser),
    loading,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
