import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { getStorageItem, setStorageItem } from '../utils/helpers';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStorageItem('dressger_user', null));
  const [loading, setLoading] = useState(false);

  // Synchronize localStorage with statenpm ls react-toastify
  useEffect(() => {
    if (user) {
      setStorageItem('dressger_user', user);
    } else {
      localStorage.removeItem('dressger_user');
    }
  }, [user]);

  // Login handler
  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.get('/users', {
        params: { email, password }
      });
      
      if (response.data.length > 0) {
        const loggedInUser = response.data[0];
        // Generate mock token for auth header interceptor
        const userWithToken = {
          ...loggedInUser,
          token: `mock-jwt-token-for-${loggedInUser.id}-${Date.now()}`
        };
        setUser(userWithToken);
        return { success: true };
      } else {
        return { success: false, message: 'Invalid email or password.' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Network error occurred. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  // Register handler
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      // Check if email already exists
      const checkResponse = await api.get('/users', {
        params: { email }
      });

      if (checkResponse.data.length > 0) {
        return { success: false, message: 'Email is already registered.' };
      }

      // Create new user
      const response = await api.post('/users', {
        name,
        email,
        password,
        role: 'customer' // Defaults to customer
      });

      if (response.data) {
        const newUser = response.data;
        const userWithToken = {
          ...newUser,
          token: `mock-jwt-token-for-${newUser.id}-${Date.now()}`
        };
        setUser(userWithToken);
        return { success: true };
      }
      return { success: false, message: 'Registration failed.' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'Server error. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  // Logout handler
  const logout = () => {
    setUser(null);
  };

  // Check if current user is admin
  const isAdmin = user && user.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
