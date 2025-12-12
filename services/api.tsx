import { ApiError, AuthResponse, LoginCredentials } from '@/types';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { networkService } from './network';
import { storage } from './storage';

const BASE_URL = "http://192.168.100.19:8000/api";


export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await storage.getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle errors and token refresh
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Handle 401 - Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await storage.getRefreshToken();
        if (refreshToken) {
          const response = await axios.post(`${BASE_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });

          const { token } = response.data;
          await storage.setAuthToken(token);

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${token}`;
          }

          return api(originalRequest);
        }
      } catch (refreshError) {
        await storage.clearAuth();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// API Methods
export const authService = {
 
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const networkStatus = await networkService.getStatus();
    
    if (networkStatus === 'offline') {
      throw new Error('Pas de connexion internet. Veuillez vous connecter pour vous authentifier.');
    }

    const response = await api.post<AuthResponse>('/auth/login', credentials);
    console.log(response.data);
    
    
    if (response.data.token) {
      await storage.setAuthToken(response.data.token);
      if (response.data.refresh_token) {
        await storage.setRefreshToken(response.data.refresh_token);
      }
      if (response.data.user) {
        await storage.setUserData(response.data.user);
      }
    }

    return response.data;
  },

  async logout(): Promise<void> {
    try {
      const networkStatus = await networkService.getStatus();
      if (networkStatus === 'online') {
        await api.post('/auth/logout');
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await storage.clearAuth();
    }
  },

  async getCurrentUser(): Promise<any> {
    const response = await api.get('/auth/me');
    if (response.data) {
      await storage.setUserData(response.data);
    }
    return response.data;
  },
};

export default api;
