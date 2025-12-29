import { AuthLoginResult, AuthResponse, LoginCredentials } from '@/types';
import axios, { AxiosError } from 'axios';
import { storage } from './storage';

export const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL ?? 'http://192.168.100.86:8000/api')
  .replace(/\/+$/, '')
  .replace(/\/auth$/, '');

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export async function request<T>(
  path: string,
  options: {
    method?: HttpMethod;
    body?: any;
    token?: string | null;
  } = {},
): Promise<T> {
  const { method = 'GET', body, token } = options;
  try {
    const response = await api.request<T>({
      url: path,
      method,
      data: body,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    
    return response.data;
  } catch (err) {
    const error = err as AxiosError<any>;
    const status = error.response?.status;
    const data = error.response?.data;
    const message = data?.message || data?.error || error.message || 'Erreur réseau';
    
    const wrapped: any = new Error(message);
    wrapped.status = status;
    wrapped.data = data;
    throw wrapped;
  }
}

export const authService = {

  async login(credentials: LoginCredentials): Promise<AuthLoginResult> {
    return request<AuthLoginResult>('login', {
      method: 'POST',
      body: credentials,
    });
  },
  
  async verifyCode({
    verification_token,
    code,
  }: {
    verification_token: string;
    code: string;
  }): Promise<AuthResponse & { success: boolean; message?: string }> {
    return request('verify-code', {
      method: 'POST',
      body: { verification_token, code },
    });
  },

  async resendCode(verification_token: string): Promise<{ success: boolean; message?: string }> {
    return request('resend-code', {
      method: 'POST',
      body: { verification_token },
    });
  },

  async getCurrentUser(token?: string | null): Promise<AuthResponse['user']> {
    const authToken = token ?? (await storage.getAuthToken());
    // Routes protégées sous /auth
    return request<{ success: boolean; user: AuthResponse['user'] }>('auth/me', {
      method: 'GET',
      token: authToken ?? undefined,
    }).then((r) => r.user);
  },

  async logout(token?: string | null): Promise<void> {
    const authToken = token ?? (await storage.getAuthToken());
    if (!authToken) return;
    await request('auth/logout', {
      method: 'POST',
      token: authToken,
    });
  },
};

export default authService;
