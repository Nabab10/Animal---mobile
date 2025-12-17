import { authService } from './api';
import { AuthResponse } from '@/types';

export const userService = {
  async getProfile(): Promise<AuthResponse['user']> {
    return authService.getCurrentUser();
  },
};

export default userService;

