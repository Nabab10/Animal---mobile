export interface User {
  id: number;
  name?: string;
  nom?: string;
  prenom?: string;
  email: string | null;
  telephone?: string | null;
  phone?: string; // compat
  avatar?: string | null;
  roles?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refresh_token?: string;
}

export interface AuthLoginResult {
  success: boolean;
  message?: string;
  requires_verification?: boolean;
  verification_token?: string;
  email?: string;
  token?: string;
  token_type?: string;
  user?: User;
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

export interface Ferme {
  id: string;
  nom: string;
  localisation: string;
  nombreBovins: number;
  nomUtilisateur?: string;
  commune?: string | null;
  ville?: string | null;
  departement?: string | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
}


