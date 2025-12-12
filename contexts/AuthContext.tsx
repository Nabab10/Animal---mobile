import { authService } from '@/services/api';
import { networkService } from '@/services/network';
import { storage } from '@/services/storage';
import { LoginCredentials, NetworkStatus, User } from '@/types';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  networkStatus: NetworkStatus;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>('unknown');

  // Check network status
  useEffect(() => {
    networkService.getStatus().then(setNetworkStatus);
    const unsubscribe = networkService.subscribe(setNetworkStatus);
    return unsubscribe;
  }, []);

  // Load user from storage on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await storage.getUserData();
        const token = await storage.getAuthToken();

        if (storedUser && token) {
          setUser(storedUser);
          
          // Try to refresh user if online
          if (networkStatus === 'online') {
            try {
              const freshUser = await authService.getCurrentUser();
              setUser(freshUser);
            } catch (error) {
              // If refresh fails, use stored user
              console.log('Could not refresh user, using stored data');
            }
          }
        }
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, [networkStatus]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      const response = await authService.login(credentials);
      setUser(response.user);
    } catch (error: any) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      await authService.logout();
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      // Clear local state even if API call fails
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    if (networkStatus === 'online') {
      try {
        const freshUser = await authService.getCurrentUser();
        setUser(freshUser);
      } catch (error) {
        console.error('Error refreshing user:', error);
      }
    }
  }, [networkStatus]);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    networkStatus,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}


