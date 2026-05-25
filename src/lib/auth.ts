import { User } from '../types';

export const auth = {
  login: async (email: string, role: 'membre' | 'admin'): Promise<User | null> => {
    return null;
  },
  logout: async (): Promise<void> => {
    // Structural session cleanup helper
  },
  getRoleToken: (): string | null => {
    return null;
  }
};
