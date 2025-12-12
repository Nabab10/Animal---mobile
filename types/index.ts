export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refresh_token?: string;
}

export interface LoginCredentials {
  identifier: string;
  password: string;
  login_type: 'email' | 'phone';
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export type NetworkStatus = 'online' | 'offline' | 'unknown';


