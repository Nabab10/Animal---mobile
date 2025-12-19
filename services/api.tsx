import { AuthLoginResult, AuthResponse, LoginCredentials } from '@/types';
import axios, { AxiosError } from 'axios';
import { storage } from './storage';

// URL de base propre (retire les slashs finaux et un éventuel /auth)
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
  
  console.log('🔵 [api.request] Appel API');
  console.log('🔵 [api.request] URL complète:', `${API_BASE_URL}/${path}`);
  console.log('🔵 [api.request] Méthode:', method);
  console.log('🔵 [api.request] Body:', body ? JSON.stringify(body, null, 2) : 'Aucun');
  console.log('🔵 [api.request] Token:', token ? 'Présent' : 'Absent');
  
  try {
    console.log('🔵 [api.request] Envoi de la requête axios...');
    const response = await api.request<T>({
      url: path,
      method,
      data: body,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    console.log('🔵 [api.request] Réponse reçue, status:', response.status);
    console.log('🔵 [api.request] Réponse data:', JSON.stringify(response.data, null, 2));
    
    return response.data;
  } catch (err) {
    console.error('🔴 [api.request] Erreur axios capturée');
    const error = err as AxiosError<any>;
    const status = error.response?.status;
    const data = error.response?.data;
    const message = data?.message || data?.error || error.message || 'Erreur réseau';
    
    console.error('🔴 [api.request] Status:', status);
    console.error('🔴 [api.request] Data:', JSON.stringify(data, null, 2));
    console.error('🔴 [api.request] Message:', message);
    console.error('🔴 [api.request] Error complète:', error);
    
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
