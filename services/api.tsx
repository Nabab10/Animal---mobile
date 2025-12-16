import { LoginCredentials } from '@/types';

export const authService = {
  // Simulation d'une connexion
  async login(credentials: LoginCredentials): Promise<{ user: any; token: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Retourne un "token" et des infos utilisateur fictives
        resolve({
          token: 'fake-token-123',
          user: {
            id: 1,
            name: 'Utilisateur Test',
            email: credentials.identifier.includes('@')
              ? credentials.identifier
              : 'test@example.com',
          },
        });
      }, 1000); // simule le délai d'une requête
    });
  },

  // Simulation d'une déconnexion
  async logout(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  },

  // Simulation de récupération de l'utilisateur courant
  async getCurrentUser(): Promise<any> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 1,
          name: 'Utilisateur Test',
          email: 'test@example.com',
        });
      }, 500);
    });
  },
};

export default authService;
