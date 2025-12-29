import { authService } from '@/services/api';
import { networkService } from '@/services/network';
import { storage } from '@/services/storage';
import { AuthLoginResult, AuthResponse, LoginCredentials, NetworkStatus, User } from '@/types';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  networkStatus: NetworkStatus;
  login: (credentials: LoginCredentials) => Promise<AuthLoginResult>;
  applyAuthSession: (auth: AuthResponse) => Promise<void>;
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
              const freshUser = await authService.getCurrentUser(token);
              setUser(freshUser);
              await storage.setUserData(freshUser);
            } catch {
              console.log('Could not refresh user, using cached data');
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

  const applyAuthSession = useCallback(async (auth: AuthResponse) => {
    setUser(auth.user);
    await Promise.all([
      storage.setAuthToken(auth.token),
      storage.setUserData(auth.user),
      auth.refresh_token ? storage.setRefreshToken(auth.refresh_token) : Promise.resolve(),
    ]);
  }, []);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<AuthLoginResult> => {
      console.log('inside login');
      setIsLoading(true);
      try {
        const response = await authService.login(credentials);
        return response;
      } catch (error: any) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Essayer de déconnecter sur le serveur si online
      if (networkStatus === 'online') {
        try {
          const token = await storage.getAuthToken();
          await authService.logout(token ?? undefined);
        } catch (error) {
          console.error('Logout API error:', error);
          // Continue avec le logout local même si l'API échoue
        }
      }
      
      // Toujours nettoyer localement
      setUser(null);
      await storage.clearAuth();
    } catch (error) {
      console.error('Logout error:', error);
      // Clear local state even if there's an error
      setUser(null);
      await storage.clearAuth();
    } finally {
      setIsLoading(false);
    }
  }, [networkStatus]);

  const refreshUser = useCallback(async () => {
    if (networkStatus === 'online') {
      try {
        const token = await storage.getAuthToken();
        if (!token) return;
        const freshUser = await authService.getCurrentUser(token);
        setUser(freshUser);
        await storage.setUserData(freshUser);
      } catch (error) {
        console.error('Error refreshing user:', error);
        // Si le token est invalide, on nettoie et force la reconnexion
        // @ts-ignore
        const status = (error as any)?.status;
        if (status === 401 || status === 403) {
          setUser(null);
          await storage.clearAuth();
        }
      }
    }
  }, [networkStatus]);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    networkStatus,
    login,
    applyAuthSession,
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


