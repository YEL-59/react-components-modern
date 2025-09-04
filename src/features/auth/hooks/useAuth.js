import { useState, useEffect, useCallback } from 'react';
import { useAuthContext } from '../context/AuthContext';
import { authService } from '../utils/authHelpers';

const useAuth = () => {
  const { user, setUser, token, setToken } = useAuthContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Check if user is authenticated
  const isAuthenticated = Boolean(user && token);

  // Login function
  const login = useCallback(async (credentials) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await authService.login(credentials);
      setUser(response.user);
      setToken(response.token);
      
      // Store token in localStorage
      localStorage.setItem('authToken', response.token);
      
      return response;
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [setUser, setToken]);

  // Logout function
  const logout = useCallback(async () => {
    setIsLoading(true);
    
    try {
      await authService.logout();
    } catch (err) {
      console.warn('Logout request failed:', err);
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem('authToken');
      setIsLoading(false);
    }
  }, [setUser, setToken]);

  // Refresh token
  const refreshAuth = useCallback(async () => {
    const storedToken = localStorage.getItem('authToken');
    
    if (!storedToken) return;
    
    setIsLoading(true);
    
    try {
      const response = await authService.refreshToken(storedToken);
      setUser(response.user);
      setToken(response.token);
      localStorage.setItem('authToken', response.token);
    } catch (err) {
      // Token is invalid, clear storage
      localStorage.removeItem('authToken');
      setUser(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  }, [setUser, setToken]);

  // Initialize auth on mount
  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    refreshAuth
  };
};

export default useAuth;
